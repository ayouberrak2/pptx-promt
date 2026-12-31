// Crée un fichier HTML autonome avec Node, sans paquet externe.
import {readFileSync, writeFileSync} from "node:fs";
const read = (path, format = "utf8") => readFileSync(new URL(path,import.meta.url),format);
const embed = source => source.replace(/assets\/[\w-]+\.(woff2|png)/g,(path,type)=>{
  const mime = type === "png" ? "image/png" : "font/woff2";
  return "data:" + mime + ";base64," + read(path,"base64");
});

const css = embed(read("styles.css"));
const rights = ["dm-sans","newsreader","plex-mono"].map(f=>read("assets/"+f+"-LICENSE.txt")).join("\n\n");
const page = embed(read("index.html"))
  .replace('<link rel="stylesheet" href="styles.css">',()=>"<style>\n"+css+"\n</style>")
  .replace('<script src="presentation.js" defer></script>',"")
  .replace("</body>",()=>"<script>\n"+read("presentation.js")+"\n</script>\n<!--\n"+rights+"\n-->\n</body>");
writeFileSync(new URL("Prompt-Context.html",import.meta.url),page);
