# Vector test files written with pyshp / json / plain KML, and reference values for test_plus.js
import shapefile, json
E0, N0 = 525277.1, 2997758.4
w = shapefile.Writer('license', shapeType=shapefile.POLYGON, encoding='utf-8'); w.field('NAME', 'C', 40); w.field('CODE', 'N', 8, 0)
outer = [[E0-500, N0-500], [E0-500, N0+500], [E0+500, N0+500], [E0+500, N0-500], [E0-500, N0-500]]       # clockwise
hole = [[E0+100, N0-100], [E0+300, N0-100], [E0+300, N0+100], [E0+100, N0+100], [E0+100, N0-100]]       # counter-clockwise
w.poly([outer, hole]); w.record('رخصة تجريبية', 12); w.close()
open('license.prj', 'w').write('PROJCS["WGS_1984_UTM_Zone_36N",GEOGCS["GCS_WGS_1984"],PROJECTION["Transverse_Mercator"]]')
w = shapefile.Writer('faults', shapeType=shapefile.POLYLINE); w.field('TYPE', 'C', 20)
w.line([[[E0-400, N0-300], [E0+400, N0+250]]]); w.record('fault'); w.line([[[E0-100, N0+400], [E0+200, N0-450], [E0+250, N0-480]]]); w.record('dyke'); w.close()
w = shapefile.Writer('samples', shapeType=shapefile.POINT); w.field('ID', 'C', 10); w.field('U_PPM', 'N', 10, 2)
for i, (dx, dy, u) in enumerate([(10, 20, 12.5), (-40, 60, 85.25), (150, -30, 3.1)]): w.point(E0+dx, N0+dy); w.record(f'S{i+1}', u)
w.close()
gj = {"type": "FeatureCollection", "features": [
  {"type": "Feature", "properties": {"name": "exclusion"}, "geometry": {"type": "Polygon", "coordinates": [[[33.254, 27.101], [33.256, 27.101], [33.256, 27.103], [33.254, 27.103], [33.254, 27.101]]]}},
  {"type": "Feature", "properties": {"name": "road"}, "geometry": {"type": "MultiLineString", "coordinates": [[[33.25, 27.10], [33.26, 27.105]], [[33.26, 27.105], [33.27, 27.11]]]}},
  {"type": "Feature", "properties": {"eU": 140}, "geometry": {"type": "Point", "coordinates": [33.2551, 27.1021]}}]}
json.dump(gj, open('zones.geojson', 'w'))
kml = '''<?xml version="1.0"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document>
<Placemark><name>Camp</name><Point><coordinates>33.252,27.098,0</coordinates></Point></Placemark>
<Placemark><name><![CDATA[Track A]]></name><ExtendedData><Data name="width"><value>4</value></Data></ExtendedData><LineString><coordinates>33.25,27.09 33.255,27.10 33.26,27.102</coordinates></LineString></Placemark>
<Placemark><name>Protected</name><Polygon><outerBoundaryIs><LinearRing><coordinates>33.24,27.09 33.245,27.09 33.245,27.095 33.24,27.095 33.24,27.09</coordinates></LinearRing></outerBoundaryIs><innerBoundaryIs><LinearRing><coordinates>33.241,27.091 33.242,27.091 33.242,27.092 33.241,27.091</coordinates></LinearRing></innerBoundaryIs></Polygon></Placemark>
</Document></kml>'''
open('places.kml', 'w').write(kml)
open('samples.csv', 'w').write('id,E,N,eU_ppm,note\nA1,525290,2997770,45.2,trench\nA2,525310.5,2997700,120,"wadi"\nA3,,2997700,5,bad\n')
ref = {}
for nm in ['license', 'faults', 'samples']:
    r = shapefile.Reader(nm, encoding='utf-8')
    ref[nm] = [dict(type=s.shapeTypeName, parts=list(s.parts), points=[list(p) for p in s.points], rec=list(rec)) for s, rec in zip(r.shapes(), r.records())]
json.dump(ref, open('ref.json', 'w'), ensure_ascii=False); print('ok')
