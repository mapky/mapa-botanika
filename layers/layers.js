var wms_layers = [];

var lyr_DMR50TieovanrelifZBGISGK_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://zbgisws.skgeodesy.sk/zbgis_dmr_wms/service.svc/get",
                              attributions: ' ',
                              params: {
                                "LAYERS": "0",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'DMR 5.0 - Tieňovaný reliéf - ZBGIS GKÚ',
                            popuplayertitle: 'DMR 5.0 - Tieňovaný reliéf - ZBGIS GKÚ',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_DMR50TieovanrelifZBGISGK_0, 0]);

        var lyr_PodkladovmapaCartoLight_1 = new ol.layer.Tile({
            'title': 'Podkladová mapa - Carto Light',
            'opacity': 0.800000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.pn'
            })
        });
var format_VskytrastlinnchdruhovvCHKOKysuce_2 = new ol.format.GeoJSON();
var features_VskytrastlinnchdruhovvCHKOKysuce_2 = format_VskytrastlinnchdruhovvCHKOKysuce_2.readFeatures(json_VskytrastlinnchdruhovvCHKOKysuce_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VskytrastlinnchdruhovvCHKOKysuce_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VskytrastlinnchdruhovvCHKOKysuce_2.addFeatures(features_VskytrastlinnchdruhovvCHKOKysuce_2);
cluster_VskytrastlinnchdruhovvCHKOKysuce_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_VskytrastlinnchdruhovvCHKOKysuce_2
});
var lyr_VskytrastlinnchdruhovvCHKOKysuce_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_VskytrastlinnchdruhovvCHKOKysuce_2, 
                style: style_VskytrastlinnchdruhovvCHKOKysuce_2,
                popuplayertitle: 'Výskyt rastlinných druhov v CHKO Kysuce',
                interactive: true,
                title: '<img src="styles/legend/VskytrastlinnchdruhovvCHKOKysuce_2.png" /> Výskyt rastlinných druhov v CHKO Kysuce'
            });
var format_tvorce_3 = new ol.format.GeoJSON();
var features_tvorce_3 = format_tvorce_3.readFeatures(json_tvorce_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tvorce_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tvorce_3.addFeatures(features_tvorce_3);
var lyr_tvorce_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tvorce_3, 
                style: style_tvorce_3,
                popuplayertitle: 'Štvorce',
                interactive: true,
                title: '<img src="styles/legend/tvorce_3.png" /> Štvorce'
            });
var format_HraniceCHKOKysuce_4 = new ol.format.GeoJSON();
var features_HraniceCHKOKysuce_4 = format_HraniceCHKOKysuce_4.readFeatures(json_HraniceCHKOKysuce_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HraniceCHKOKysuce_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HraniceCHKOKysuce_4.addFeatures(features_HraniceCHKOKysuce_4);
var lyr_HraniceCHKOKysuce_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HraniceCHKOKysuce_4, 
                style: style_HraniceCHKOKysuce_4,
                popuplayertitle: 'Hranice CHKO Kysuce',
                interactive: false,
                title: '<img src="styles/legend/HraniceCHKOKysuce_4.png" /> Hranice CHKO Kysuce'
            });

lyr_DMR50TieovanrelifZBGISGK_0.setVisible(true);lyr_PodkladovmapaCartoLight_1.setVisible(true);lyr_VskytrastlinnchdruhovvCHKOKysuce_2.setVisible(true);lyr_tvorce_3.setVisible(true);lyr_HraniceCHKOKysuce_4.setVisible(true);
var layersList = [lyr_DMR50TieovanrelifZBGISGK_0,lyr_PodkladovmapaCartoLight_1,lyr_VskytrastlinnchdruhovvCHKOKysuce_2,lyr_tvorce_3,lyr_HraniceCHKOKysuce_4];
lyr_VskytrastlinnchdruhovvCHKOKysuce_2.set('fieldAliases', {'fid': 'fid', 'DB_PISMENO': 'Číslo štvorca', 'DB': 'DB', 'CHR': 'CHR', 'Orchids': 'Orchids', 'CHR_CHU': 'Druh', 'CHR_CHUpok': 'CHR_CHUpok', });
lyr_tvorce_3.set('fieldAliases', {'DB_PISMENO': 'DB_PISMENO', 'DB': 'DB', });
lyr_HraniceCHKOKysuce_4.set('fieldAliases', {'HECTARES': 'HECTARES', 'NAZOV': 'NAZOV', 'VYM_CHKO': 'VYM_CHKO', 'VYM_HA': 'VYM_HA', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', });
lyr_VskytrastlinnchdruhovvCHKOKysuce_2.set('fieldImages', {'fid': 'TextEdit', 'DB_PISMENO': 'TextEdit', 'DB': 'TextEdit', 'CHR': 'TextEdit', 'Orchids': 'TextEdit', 'CHR_CHU': 'TextEdit', 'CHR_CHUpok': 'TextEdit', });
lyr_tvorce_3.set('fieldImages', {'DB_PISMENO': 'TextEdit', 'DB': 'TextEdit', });
lyr_HraniceCHKOKysuce_4.set('fieldImages', {'HECTARES': 'TextEdit', 'NAZOV': 'TextEdit', 'VYM_CHKO': 'TextEdit', 'VYM_HA': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', });
lyr_VskytrastlinnchdruhovvCHKOKysuce_2.set('fieldLabels', {'fid': 'hidden field', 'DB_PISMENO': 'inline label - visible with data', 'DB': 'hidden field', 'CHR': 'hidden field', 'Orchids': 'hidden field', 'CHR_CHU': 'inline label - visible with data', 'CHR_CHUpok': 'hidden field', });
lyr_tvorce_3.set('fieldLabels', {'DB_PISMENO': 'hidden field', 'DB': 'hidden field', });
lyr_HraniceCHKOKysuce_4.set('fieldLabels', {'HECTARES': 'no label', 'NAZOV': 'no label', 'VYM_CHKO': 'no label', 'VYM_HA': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', });
lyr_HraniceCHKOKysuce_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});