// The upload compiler is older than the IDE runtime. Reject unsupported
// syntax during export rather than discovering it during upload.
exports.check=function(ts,code,file){
 const source=ts.createSourceFile(file,code,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),issues=[];
 if(source.parseDiagnostics.length)throw Error('小游戏脚本语法错误：'+file+'：'+ts.flattenDiagnosticMessageText(source.parseDiagnostics[0].messageText,' '));
 function visit(node){
  const kind=ts.SyntaxKind;
  if((node.kind===kind.CatchClause&&!node.variableDeclaration)||node.questionDotToken||node.kind===kind.QuestionQuestionToken||node.kind===kind.QuestionQuestionEqualsToken||node.kind===kind.AmpersandAmpersandEqualsToken||node.kind===kind.BarBarEqualsToken||node.kind===kind.BigIntLiteral||node.kind===kind.PrivateIdentifier||node.kind===kind.PropertyDeclaration||node.kind===kind.ClassStaticBlockDeclaration||node.kind===kind.SpreadAssignment)issues.push(source.getLineAndCharacterOfPosition(node.getStart(source)).line+1);
  ts.forEachChild(node,visit);
 }
 visit(source);if(issues.length)throw Error('小游戏上传不支持的语法：'+file+'，行 '+[...new Set(issues)].join(','));
};
exports.transpile=function(ts,code,file){
 const output=ts.transpileModule(code,{fileName:file,compilerOptions:{target:ts.ScriptTarget.ES2017,module:ts.ModuleKind.CommonJS,experimentalDecorators:true}}).outputText;
 exports.check(ts,output,file);return output;
};
