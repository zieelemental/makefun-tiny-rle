f=require('fs'),i='/input/',n=f.readdirSync(i)+''
f.writeFileSync('/output/'+n.replace(/..$/,'out'),(f.readFileSync(i+n)+'').replace(/\d+\n|(.)\1*/g,(a,b)=>b?a.length+b:''))