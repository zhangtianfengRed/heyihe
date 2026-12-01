const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const deps=path.join(__dirname,'build-tools/node_modules');
const parser=require(deps+'/@babel/parser'),traverse=require(deps+'/@babel/traverse').default,generate=require(deps+'/@babel/generator').default,t=require(deps+'/@babel/types');
const root=path.resolve(__dirname,'..'),baseline=path.join(root,'output/behavior-refactor/baseline/definitions.js');
const destination=path.join(root,'recreation/cocos-3.8.8/native/vendor/refactored');
const ast=parser.parse(fs.readFileSync(baseline,'utf8'));
const groups=new Map(),report=[],registrations=[];
const nameOf=call=>call.arguments[0].value.split('/').at(-1);
const category=name=>/Polygon|Partition/.test(name)?'geometry':/gameMap|gameItem|pieceGroup|mergeParticle|moveIcon|guide/i.test(name)?'interaction':/Panel|Layer|scene|loading|main\.ts|game\.ts/.test(name)?'screens':/platform|http|env|gm-|sound|events|resources|manager|tool|common/i.test(name)?'services':/proto|mjs|\.js|Helpers/.test(name)?'compatibility':'state';
function reshape(moduleAst,info){
 const asyncBindings=new Set();
 traverse(moduleAst,{AssignmentExpression(p){if(t.isIdentifier(p.node.left)&&t.isMemberExpression(p.node.right)&&t.isIdentifier(p.node.right.property,{name:'asyncToGenerator'}))asyncBindings.add(p.scope.getBinding(p.node.left.name));}});
 traverse(moduleAst,{SequenceExpression(p){
  const expressions=p.node.expressions,last=expressions.at(-1),assignment=expressions.at(-2);
  if(expressions.length!==2||!t.isAssignmentExpression(assignment,{operator:'='})||!t.isIdentifier(assignment.left)||!t.isCallExpression(assignment.right)||!t.isIdentifier(assignment.right.callee)||!asyncBindings.has(p.scope.getBinding(assignment.right.callee.name)))return;
  if(!t.isFunctionExpression(last)||last.params.length||last.body.body.length!==1)return;
  const statement=last.body.body[0],call=statement.argument;
  if(!t.isReturnStatement(statement)||!t.isCallExpression(call)||!t.isMemberExpression(call.callee)||!t.isIdentifier(call.callee.object,{name:assignment.left.name})||!t.isIdentifier(call.callee.property,{name:'apply'})||call.arguments.length!==2||!t.isThisExpression(call.arguments[0])||!t.isIdentifier(call.arguments[1],{name:'arguments'}))return;
  const binding=p.scope.getBinding(assignment.left.name);if(!binding||binding.referencePaths.length!==1)return;
  p.replaceWith(t.sequenceExpression([assignment,t.identifier(assignment.left.name)]));info.mergedAsyncForwarders++;
 }});
 traverse(moduleAst,{FunctionExpression(p){
  if(p.node.id||p.node.generator||p.node.async||!p.parentPath.isAssignmentExpression()||p.parentKey!=='right'||!t.isMemberExpression(p.parentPath.node.left))return;
  const assignment=p.parentPath,owner=assignment.getFunctionParent();if(!owner?.get('body').isBlockStatement())return;
  for(let q=assignment.parentPath;q&&q!==owner;q=q.parentPath)if(q.isLoop()||q.isIfStatement()||q.isConditionalExpression()||q.isCatchClause())return;
  const key=assignment.node.left.property,method=t.isIdentifier(key)?key.name:t.isStringLiteral(key)?key.value:'operation';
  const id=owner.scope.generateUidIdentifier(method+'Implementation');
  const fn=t.functionDeclaration(id,p.node.params,p.node.body,false,false);owner.get('body').unshiftContainer('body',fn);p.replaceWith(t.cloneNode(id));info.extractedImplementations++;
 }});
 function replaceStatement(p,statements){if(p.inList)p.replaceWithMultiple(statements);else p.replaceWith(t.blockStatement(statements));}
 function effectStatements(expression){
  if(t.isSequenceExpression(expression))return expression.expressions.flatMap(effectStatements);
  if(t.isLogicalExpression(expression)&&['&&','||'].includes(expression.operator)){info.explicitBranches++;return [t.ifStatement(expression.operator==='&&'?expression.left:t.unaryExpression('!',expression.left),t.blockStatement(effectStatements(expression.right)))];}
  if(t.isConditionalExpression(expression)){info.explicitBranches++;return [t.ifStatement(expression.test,t.blockStatement(effectStatements(expression.consequent)),t.blockStatement(effectStatements(expression.alternate)))];}
  return [t.expressionStatement(expression)];
 }
 traverse(moduleAst,{
  ReturnStatement:{exit(p){if(!t.isSequenceExpression(p.node.argument))return;const items=p.node.argument.expressions;info.expandedSequences++;replaceStatement(p,[...items.slice(0,-1).flatMap(effectStatements),t.returnStatement(items.at(-1))]);}},
  ExpressionStatement:{exit(p){if(!t.isSequenceExpression(p.node.expression)&&!t.isLogicalExpression(p.node.expression)&&!t.isConditionalExpression(p.node.expression))return;if(t.isLogicalExpression(p.node.expression)&&p.node.expression.operator==='??')return;info.expandedSequences++;replaceStatement(p,effectStatements(p.node.expression));}},
  VariableDeclaration(p){if(p.node.kind!=='var'||p.node.declarations.length<2||!p.inList)return;info.separatedDeclarations+=p.node.declarations.length-1;p.replaceWithMultiple(p.node.declarations.map(d=>t.variableDeclaration('var',[d])));}
 });
 // Serialized properties, module IDs, export keys and public prototype method keys are contracts.
 // Rename lexical bindings only; Babel preserves object shorthand keys and shadowing.
 const scopes=[];traverse(moduleAst,{Scope(p){scopes.push(p.scope);}});let sequence=0;
 for(const scope of [...new Set(scopes)].reverse())for(const [old,binding]of Object.entries(scope.bindings)){
  if(old==='arguments'||old==='System')continue;
  let hint=binding.kind==='param'?'input':'local';
  for(const ref of binding.referencePaths){const parent=ref.parentPath;if(parent.isAssignmentExpression()&&ref.key==='left'&&t.isMemberExpression(parent.node.right)&&t.isIdentifier(parent.node.right.property)){hint=parent.node.right.property.name;break;}}
  if(binding.path.isFunctionDeclaration())hint=binding.path.node.id.name.replace(/^_+/,'');
  const clean=hint.replace(/[^a-zA-Z0-9_$]/g,'')||'value',next=scope.generateUidIdentifier(clean+'_'+(++sequence)).name;
  scope.rename(old,next);info.renamedBindings++;
 }
 return moduleAst;
}
traverse(ast,{CallExpression(p){
 if(!p.get('callee').matchesPattern('System.register')||!t.isStringLiteral(p.node.arguments[0]))return;
 const captures=new Map();p.traverse({ReferencedIdentifier(q){const binding=q.scope.getBinding(q.node.name);if(binding&&!p.isAncestor(binding.path)&&q.node.name!=='System')captures.set(q.node.name,binding);}});
 for(const [name,binding]of captures)if(binding.constantViolations.length)throw Error('Mutable captured binding requires live access: '+name);
 registrations.push({path:p,node:t.cloneNode(p.node,true),captures:[...captures.keys()],module:nameOf(p.node)});
}});
for(let index=0;index<registrations.length;index++){
 const registration=registrations[index],key='registerModule'+String(index+1).padStart(3,'0'),group=category(registration.module);
 const info={id:registration.node.arguments[0].value,module:registration.module,group,key,captures:registration.captures,renamedBindings:0,extractedImplementations:0,mergedAsyncForwarders:0,expandedSequences:0,explicitBranches:0,separatedDeclarations:0};
 const wrapper=t.functionExpression(null,[t.identifier('System'),...registration.captures.map(n=>t.identifier(n))],t.blockStatement([t.expressionStatement(registration.node)]));
 wrapper.body.directives=[t.directive(t.directiveLiteral('use strict'))];
 const moduleAst=t.file(t.program([t.expressionStatement(wrapper)]));
 if(group!=='compatibility')reshape(moduleAst,info);
 const code=generate(moduleAst.program.body[0].expression,{comments:false,compact:false}).code;
 if(!groups.has(group))groups.set(group,[]);groups.get(group).push(`// ${info.id}\nwindow.__heyiheRuntimeModules.${key} = ${code};\n`);
 registration.path.replaceWith(t.callExpression(t.memberExpression(t.memberExpression(t.identifier('window'),t.identifier('__heyiheRuntimeModules')),t.identifier(key)),[t.identifier('System'),...registration.captures.map(n=>t.identifier(n))]));
 report.push(info);
}
const install=ast.program.body.find(n=>t.isExpressionStatement(n)&&t.isAssignmentExpression(n.expression)&&t.isMemberExpression(n.expression.left)&&t.isIdentifier(n.expression.left.property,{name:'installOriginalDefinitions'}));
if(!install)throw Error('Installer not found');install.expression.left.property.name='installRefactoredDefinitions';
fs.mkdirSync(destination,{recursive:true});const files=[];
for(const [group,modules]of groups){const file=group+'.js';fs.writeFileSync(path.join(destination,file),'window.__heyiheRuntimeModules = window.__heyiheRuntimeModules || {};\n'+modules.join('\n'));files.push(file);}
fs.writeFileSync(path.join(destination,'registry.js'),generate(ast,{comments:false,compact:false}).code+'\n');
const totals={};for(const row of report)for(const key of ['renamedBindings','extractedImplementations','mergedAsyncForwarders','expandedSequences','explicitBranches','separatedDeclarations'])totals[key]=(totals[key]||0)+row[key];
const manifest={version:1,baselineHash:crypto.createHash('sha256').update(fs.readFileSync(baseline)).digest('hex'),registeredModules:report.length,files,totals,modules:report};
fs.writeFileSync(path.join(destination,'manifest.json'),JSON.stringify(manifest,null,2));fs.writeFileSync(path.join(root,'output/behavior-refactor/manifest.json'),JSON.stringify(manifest,null,2));console.log(JSON.stringify({destination,registeredModules:report.length,groups:files,totals}));
