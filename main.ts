f=require('fs'),n=f.globSync('/input/*')[0];f.writeFileSync('/output'+n.slice(6,-2)+'out',f.readFileSync(n).map(c=>c^32*((c|32)-97>>>0<26)))
