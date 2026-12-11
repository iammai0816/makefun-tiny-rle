f=require('fs'),a='/input/',i=f.readdirSync(a)[0],f.writeFileSync('/output/'+i.slice(0,-2)+'out',f.readFileSync(a+i,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
