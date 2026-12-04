(() => {
    const container = document.getElementById('pickup-map');
    const status = document.getElementById('pickup-map-status');
    if (!window.L || typeof pickupBoundaries === 'undefined') return;

    container.hidden = false;
    const map = L.map(container, { scrollWheelZoom: false, maxZoom: 19 });
    const streets = L.tileLayer('https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
        maxNativeZoom: 16,
        attribution: 'Map services and data available from <a href="https://www.usgs.gov/programs/national-geospatial-program/national-map">U.S. Geological Survey, National Geospatial Program</a>.'
    }).addTo(map);
    const area = L.geoJSON(pickupBoundaries, {
        style: { color: '#154334', weight: 2, fillOpacity: 0.28 },
        pointToLayer: (feature, location) => {
            const label = document.createElement('span');
            label.textContent = feature.properties.name;
            return L.marker(location, {
                icon: L.divIcon({ className: 'pickup-area-label', html: label, iconSize: [0, 0] }),
                interactive: false,
                keyboard: false
            });
        },
        onEachFeature: (feature, layer) => {
            if (feature.geometry.type !== 'Polygon') return;
            const name = document.createElement('span');
            name.textContent = feature.properties.name;
            layer.bindPopup(name);
        }
    }).addTo(map);

    let hasStreetTiles = false;
    streets.on('tileload', () => {
        hasStreetTiles = true;
        status.hidden = true;
    });
    streets.on('loading', () => { hasStreetTiles = false; });
    streets.on('load', () => { status.hidden = hasStreetTiles; });
    map.fitBounds(area.getBounds(), { padding: [18, 18] });
})();
