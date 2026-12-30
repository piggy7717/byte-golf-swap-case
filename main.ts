let f=require('fs'),n=f.readdirSync('/input')[0];f.writeFileSync('/output/'+n.slice(0,-3)+'.out',f.readFileSync('/input/'+n).map(c=>c>64&&c<91||c>96&&c<123?c^32:c))
