// Bounded LRU, with explicit owners for resources still displayed by a node.
export class ResourceCache{
 constructor(limit,dispose){this.limit=limit;this.dispose=dispose;this.entries=new Map();this.owners=new Map();}
 get(key){const value=this.entries.get(key);if(value){this.entries.delete(key);this.entries.set(key,value);}return value;}
 set(key,value){this.entries.set(key,value);this.trim(key);return value;}
 pin(owner,key){if(this.owners.get(owner)===key)return;this.owners.set(owner,key);this.trim(key);}
 unpin(owner){this.owners.delete(owner);this.trim();}
 trim(protectedKey){for(const [key,value] of this.entries){if(this.entries.size<=this.limit)break;if(key===protectedKey||[...this.owners.values()].includes(key))continue;this.entries.delete(key);this.dispose(value);}}
 stats(){return {entries:this.entries.size,pinned:new Set(this.owners.values()).size,limit:this.limit};}
}
