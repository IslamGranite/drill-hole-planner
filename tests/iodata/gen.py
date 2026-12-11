import openpyxl, ezdxf, os
d=os.path.dirname(os.path.abspath(__file__))
wb=openpyxl.Workbook(); ws=wb.active; ws.title='Collars'
ws.append(['HoleID','Easting','Northing','RL','Azimuth','Dip','Depth'])
ws.append(['DD-1',525300.5,2997700.25,298.4,300,-60,95.5])
ws.append(['DD-2',525340,2997690,297.1,300,-55,110])
ws.append(['DD-3 "x"',525380,2997680,296,None,-90,80])
ws2=wb.create_sheet('Assays'); ws2.append(['BHID','From','To','eU ppm']); 
for f,t,v in [(50,51,120),(51,52.5,340.5),(52.5,54,88)]: ws2.append(['DD-1',f,t,v])
ws3=wb.create_sheet('Empty')
wb.save(os.path.join(d,'collars.xlsx'))
open(os.path.join(d,'surveys_semicolon.csv'),'w',encoding='utf-8').write('Hole;Depth;Azimuth;Dip\nDD-1;0;300;-60\nDD-1;30;301,5;-59,2\n"DD-2";0;300;-55\n')
open(os.path.join(d,'intervals.txt'),'w').write('hole\tfrom\tto\tlith\nDD-1\t0\t50\tGR\nDD-1\t50\t54.2\tQZ\nDD-1\t54.2\t56\tQZ\nDD-2\t0\t60\tGR\nDD-2\t60\t62\tQZ\nDD-9\t1\t2\tQZ\n')
open(os.path.join(d,'arabic_1256.csv'),'wb').write('البئر,الشرقي,الشمالي\nبئر-1,525300,2997700\n'.encode('cp1256'))
doc=ezdxf.new(); m=doc.modelspace()
m.add_line((525200,2997600),(525400,2997650),dxfattribs={'layer':'FAULT'})
m.add_lwpolyline([(525250,2997700),(525300,2997720),(525320,2997760)],dxfattribs={'layer':'CONTACT'})
p=m.add_lwpolyline([(525260,2997600),(525300,2997600),(525300,2997640),(525260,2997640)],dxfattribs={'layer':'LICENCE'}); p.closed=True
m.add_point((525277,2997758),dxfattribs={'layer':'PTS'})
m.add_text('T-3',dxfattribs={'layer':'LBL','insert':(525280,2997760)})
m.add_circle((525350,2997700),10,dxfattribs={'layer':'PIT'})
m.add_polyline2d([(525100,2997500),(525150,2997520),(525200,2997500)],dxfattribs={'layer':'OLD'})
doc.saveas(os.path.join(d,'layers.dxf'))
print('ok')
