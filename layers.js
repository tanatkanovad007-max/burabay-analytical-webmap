var wms_layers = [];


        var lyr_EsriWorldImagery_0 = new ol.layer.Tile({
            'title': 'Esri World Imagery',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'Су жиналу алабы',
                interactive: false,
                title: '<img src="styles/legend/_1.png" /> Су жиналу алабы'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'Модельденген су ағындары',
                interactive: false,
                title: '<img src="styles/legend/_2.png" /> Модельденген су ағындары'
            });
var format_2026_3 = new ol.format.GeoJSON();
var features_2026_3 = format_2026_3.readFeatures(json_2026_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2026_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2026_3.addFeatures(features_2026_3);
var lyr_2026_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2026_3, 
                style: style_2026_3,
                popuplayertitle: 'Бурабай көлі 2026',
                interactive: true,
                title: '<img src="styles/legend/2026_3.png" /> Бурабай көлі 2026'
            });
var format_2016_4 = new ol.format.GeoJSON();
var features_2016_4 = format_2016_4.readFeatures(json_2016_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2016_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2016_4.addFeatures(features_2016_4);
var lyr_2016_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2016_4, 
                style: style_2016_4,
                popuplayertitle: 'Бурабай көлі 2016',
                interactive: true,
                title: '<img src="styles/legend/2016_4.png" /> Бурабай көлі 2016'
            });
var format__5 = new ol.format.GeoJSON();
var features__5 = format__5.readFeatures(json__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__5.addFeatures(features__5);
var lyr__5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__5, 
                style: style__5,
                popuplayertitle: 'Ағынның шығу нүктесі',
                interactive: true,
                title: '<img src="styles/legend/_5.png" /> Ағынның шығу нүктесі'
            });
var group_ = new ol.layer.Group({
                                layers: [lyr_EsriWorldImagery_0,lyr__1,lyr__2,lyr_2026_3,lyr_2016_4,lyr__5,],
                                fold: 'open',
                                title: 'веб-карта'});

lyr_EsriWorldImagery_0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr_2026_3.setVisible(true);lyr_2016_4.setVisible(true);lyr__5.setVisible(true);
var layersList = [group_];
lyr__1.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', });
lyr__2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'order': 'order', 'length': 'length', });
lyr_2026_3.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'area_km2': 'area_km2', });
lyr_2016_4.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'area_km2': 'area_km2', });
lyr__5.set('fieldAliases', {'fid': 'fid', });
lyr__1.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', });
lyr__2.set('fieldImages', {'fid': 'TextEdit', 'id': 'Range', 'order': 'Range', 'length': 'TextEdit', });
lyr_2026_3.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', 'area_km2': '', });
lyr_2016_4.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', 'area_km2': '', });
lyr__5.set('fieldImages', {'fid': 'TextEdit', });
lyr__1.set('fieldLabels', {'fid': 'no label', 'DN': 'no label', });
lyr__2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'order': 'no label', 'length': 'no label', });
lyr_2026_3.set('fieldLabels', {'fid': 'hidden field', 'DN': 'hidden field', 'area_km2': 'no label', });
lyr_2016_4.set('fieldLabels', {'fid': 'hidden field', 'DN': 'hidden field', 'area_km2': 'no label', });
lyr__5.set('fieldLabels', {'fid': 'hidden field', });
lyr__5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});