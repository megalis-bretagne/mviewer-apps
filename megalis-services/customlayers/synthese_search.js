{
    mviewer.customLayers.synthese_search = {
        layer: new ol.layer.Vector({
            source: new ol.source.Vector({
                url: `${mviewer.env?.data_server_url}/geoserver/megalis/wfs?SERVICE=WFS&VERSION=2.0.0&REQUEST=GETFEATURE&TYPENAME=services_organisme&CQL_FILTER=annee=2026&propertyName=organisme,siren,level,geom&outputFormat=application/json&srsName=EPSG:4326`,
                format: new ol.format.GeoJSON()
            }),
            style: null
        }),
        handle: false
    };
}