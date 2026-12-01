原版资源导出

native: 按可读资源路径命名的原始 PNG、音频、图集与字体，字节不变（标记 derivedFromAtlas 的启动占位图为原图集无损提取）。
compiled-imports: 将发布合并包逐资源拆分，保留共享类表、UUID和序列化字段；仍为发布格式。
level-assets.json: 105关配置、预制体UUID、原始贴图之间的对应关系。
resource-catalog.json: 来源与SHA256。

此目录不是完整原始Cocos编辑器工程，不能把compiled-imports直接当作可编辑.prefab。可运行工程见 ../recreation/cocos-3.8.8。
