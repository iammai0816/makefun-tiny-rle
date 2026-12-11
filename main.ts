f=require('fs'),a='/input/',i=f.readdirSync(a)[0],s=f.readFileSync(a+i,'utf8').replace(/.*\n/,''),f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.replace(/(.)\1*/g,m=>m.length+m[0]))
