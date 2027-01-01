// The connected-world stand-in, in metres. +x is east, +z is south (north is -z, the way the camera faces). Edit freely:
// move a point, change a height, add a route, then reload. Generated once from the approved map (revision 2).
const WORLD={
  size:{x:200,z:180},

  // ---- where people stand and where prompts appear (same metres). Move these to move the story ----
  people:{Bram:[-28,7.1],Hesta:[-11.8,10.6],Pellia:[-18.5,7.1],Tamsin:[-26.6,15.6],Corren:[-21.4,15.6],
    Sera:[27,6.8],Edda:[38,6.8],Lysa:[-129,37],Mira:[-170,47],Orin:[-167,48.5],Dalen:[-164,46],
    Harl:[-50,-81],Edric:[-17,-135],Jory:[-.5,64],Ansel:[6,63],Nessa:[33,40]},
  spots:{bram:[-28,7.9],hesta:[-12.6,10.6],pellia:[-18.5,7.9],tam:[-26.6,14.8],cor:[-21.4,14.8],rumor:[-24,18],fountain:[-24,14],
    sera:[27,7.8],edda:[38,7.8],cmp:[40,9.4],hall:[-13,-21.6],hallExit:[-13,-20],d1:[-28,-20.8],d2:[13,-22.6],
    rise:[112,-61],quarry:[148.8,-37],shelter:[141,-88.5],ridge:[172,-108],in:[166,-126.4],sornExit:[166,-123.5],nessa:[33,40.9],
    lysa:[-129,37.8],marker:[-125,30],goat:[-141,42],over:[-155,79],mira:[-170,47.8],orin:[-167,49.3],dalen:[-164,46.8],
    harl:[-50,-80.2],tree0:[-60,-90],tree1:[-68,-98],tree2:[-75,-104],circle:[-80,-109],edric:[-17,-134.2],bell:[-23.5,-139],socket:[-20,-137.6],notch:[-16.5,-139],
    jory:[-.5,64.8],moor:[4.6,66],far:[.6,89.4],Landing:[2,67.4],FarStage:[2,87],arrive:[-49,14]},
  // gates stay shut until the investigation is authorized: [x, z, half width]
  gates:[[-54.6,14,4],[0,-40,4],[36.7,-20.8,4],[0,52,4.5]],
  // town houses placed by hand: [x, z, kind, turn]
  houses:[[-44,24.5,'cottage',3.14],[-36,24.5,'cottage',3.14],[-28,24.5,'shop',3.14],[-20,24.5,'cottage',3.14],[-12,24.5,'cottage',3.14],[9,24.5,'shop',3.14],[-37,31.5,'cottage',0],[-28,31.5,'cottage',0],[-19,31.5,'shop',0],[-10,31.5,'cottage',0],[10,31.5,'cottage',0],[19,31.5,'shop',0],[27,31.5,'cottage',0],[-36,44.5,'cottage',0],[-26,44.5,'shop',0],[-16,44.5,'cottage',0],[14,44.5,'cottage',0],[24,44.5,'shop',0],[-41,3,'shop',0],[-10,3,'cottage',0],[-44,-6,'shop',0],[-26,-6,'cottage',0],[-18,-6,'cottage',0],[-10,-6,'shop',0],[11,-6,'cottage',0],[26,-5,'cottage',0],[34,-5,'cottage',0],[42,-5,'shop',0],[24,21,'shop',3.14],[42,21,'cottage',3.14],[26,-22,'cottage',-1.57],[20,-31,'cottage',0]],
  // ---- the walled city: a half ellipse, flat side on the river, curving north ----
  city:{x:0,z:52,rx:60,rz:92},
  // terraces inside the wall (first match wins): [x0, x1, z0, z1, height]
  terraces:[[-99,99,-99,-12,6],[18,99,-12,24,3.6],[-99,99,36,99,.8],[-99,99,-99,99,2]],
  // stairways between them: [x0, x1, z0, z1, axis, height at low coordinate, height at high coordinate]
  stairs:[[14,22,-3,1,'x',2,3.6],[-4,4,-18,-6,'z',6,2],[-39,-33,-18,-6,'z',6,2],[24,30,-18,-6,'z',6,3.6],[14,22,10,18,'x',2,3.6],[29,35,20,28,'z',3.6,2],[-4,4,32,40,'z',2,.8],[28,34,32,40,'z',2,.8]],
  // paved streets: [x0, z0, x1, z1, width]
  streets:[[-54,14,42,14,6],[0,-40,0,52,6],[-36,-20.8,36,-20.8,5],[-46,-1,46,-1,3.6],[-48,26.5,44,26.5,3.6],[-48,38.5,48,38.5,4],[32,-12,32,36,3.6],[-36,-15,-36,22,3.6]],
  // main roads outside the walls are paved; every other route is a dirt track
  paved:['WestGate Bridge b1 Marr','NGate o1 OGate Harl','Quay Landing','FarStage m1 m2 Trade','EGate u1 Cairns Three u2 u3 PShelter u4 u5 Sorn'],

  // named points: [x, z, height]
  places:{
    WestGate:[-52.0, 14.0, 2],
    Market:[-16.0, 14.0, 2],
    Cross:[0.0, 14.0, 2],
    LStair:[16.0, 14.0, 2.5],
    Lantern:[31.2, 11.2, 3.6],
    UStair:[0.0, -4.0, 4],
    Upper:[0.0, -20.8, 6],
    HallFront:[-13.0, -17.0, 6],
    NGate:[0.0, -38.0, 6],
    Quay:[0.0, 46.8, 0.8],
    Shrine:[34.0, 36.0, 0.8],
    EGate:[50.0, -20.8, 7],
    Bridge:[-72.0, 15.2, 1.5],
    b1:[-106.0, 18.0, 4],
    Marr:[-132.0, 36.0, 5],
    t1:[-146.0, 60.0, 7.5],
    Overlook:[-155.2, 79.2, 10],
    o1:[-10.0, -51.2, 9],
    OGate:[-28.0, -64.0, 13],
    Harl:[-52.0, -84.0, 17],
    Circle:[-80.0, -110.0, 18],
    w1:[-6.0, -84.0, 16.5],
    w2:[-34.0, -102.0, 20],
    w3:[-8.8, -120.0, 23.5],
    Tower:[-20.0, -138.0, 26],
    l1:[-131.2, -8.0, 8],
    Lane:[-120.0, -46.0, 11],
    l2:[-104.8, -80.0, 15],
    Landing:[2.0, 67.2, -0.5],
    FarStage:[2.0, 87.2, -0.5],
    m1:[18.0, 115.2, -0.5],
    m2:[60.0, 110.0, 0],
    Trade:[104.0, 124.0, 0.5],
    c1:[-106.0, 70.0, 3],
    CrossW:[-70.0, 91.2, -0.5],
    CrossE:[-47.2, 107.2, -0.5],
    c2:[-24.0, 116.8, -0.5],
    u1:[76.0, -20.8, 10],
    Cairns:[88.8, -36.0, 14],
    Three:[112.0, -60.0, 18.5],
    u2:[142.0, -63.2, 22],
    u3:[116.0, -80.0, 25.5],
    PShelter:[140.8, -88.8, 28.5],
    u4:[174.0, -95.2, 32.5],
    u5:[144.8, -111.2, 36.5],
    Sorn:[166.0, -126.0, 40],
    q1:[136.8, -51.2, 19],
    Quarry:[148.8, -36.8, 18],
    q2:[122.0, -28.8, 16],
  },
  // roads and optional paths: place names in order
  roads:["WestGate Market Cross LStair Lantern", "Cross UStair Upper NGate", "Cross Quay Landing", "Upper EGate", "Lantern Shrine Quay", "WestGate Bridge b1 Marr t1 Overlook", "NGate o1 OGate Harl Circle", "OGate w1 w2 w3 Tower", "FarStage m1 m2 Trade", "EGate u1 Cairns Three u2 u3 PShelter u4 u5 Sorn"],
  paths:["Marr l1 Lane l2 Circle", "Marr c1 CrossW CrossE c2 FarStage", "Three q1 Quarry q2 Cairns"],
  // extra height control points [x, z, height]
  hills:[[-200.0,-180.0,22],[-140.0,-164.0,24],[-80.0,-168.0,28],[-20.0,-160.0,33],[40.0,-164.0,32],[92.0,-160.0,42],[140.0,-164.0,52],[168.0,-144.0,55],[200.0,-180.0,58],[200.0,-132.0,48],[104.0,-112.0,34],[76.0,-88.0,24],[64.0,-60.0,17],[-200.0,-100.0,16],[-200.0,-20.0,12],[-184.0,28.0,13],[-172.0,46.0,9],[-192.0,76.0,19],[-176.0,108.0,12],[-200.0,172.0,6],[-140.0,172.0,4],[-140.0,132.0,3],[-104.0,108.0,1],[0.0,172.0,1],[80.0,172.0,2],[200.0,172.0,4],[200.0,100.0,3],[160.0,76.0,4],[200.0,0.0,20],[172.0,28.0,8],[88.0,8.0,6],[56.0,8.0,3],[44.0,-48.0,15],[24.0,-100.0,20],[-140.0,-84.0,17],[-68.0,-136.0,23],[-100.0,-12.0,6]],
  river:{width:14,points:[[200.0,-75.2,9.0],[180.3,-52.2,7.0],[159.4,-23.3,5.0],[137.2,7.6,3.0],[113.5,36.6,1.0],[88.0,60.0,-1.0],[88.0,60.0,-1.5],[62.4,70.2,-1.5],[34.9,74.2,-1.5],[7.4,75.6,-1.5],[-18.2,77.7,-1.5],[-40.0,84.0,-1.5],[-40.0,84.0,-1.5],[-55.3,96.3,-1.6],[-64.2,113.2,-1.7],[-69.1,133.5,-1.8],[-72.3,156.2,-1.9],[-76.0,180.0,-2.0]]},   // [x, z, water height]
  stream:{width:3.6,points:[[-83.2,-63.2],[-80.9,-45.0],[-78.6,-25.5],[-75.8,-5.3],[-72.0,15.2],[-68.1,35.8],[-62.0,54.4],[-52.9,70.6],[-40.0,84.0]]},
  // places where the camera flattens and the fog recedes to show a landmark
  views:["Market", "Quay", "FarStage", "Marr", "Overlook", "OGate", "Harl", "Cairns", "Three", "PShelter","HallFront","u4"],
  // viewpoints that also tilt upward (metres the aim is raised) so a high landmark fits on screen
  lift:{Three:2.5,PShelter:3.2,u4:3.5,Quarry:2.2},
  // the everyday camera out here (indoors and in the old areas it is unchanged); tall, narrow windows pull back further
  camera:{dist:13.5,pitch:32},
  viewpoint:{radius:11,dist:12,pitch:4,fog:260},
  forest:{centre:[-46.0, -120.0],radius:[96,76]},
};
