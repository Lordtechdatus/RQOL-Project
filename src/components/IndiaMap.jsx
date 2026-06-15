import { useState } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';

const GEO_URL = '/maps/india-states.geojson';

const STATE_COLORS = {
  default: '#CBD5E1',
  hover: '#64748B',
  selected: '#F97316',
  mp: '#3B82F6',
  northernUnion: '#D6D5DA',
};

export default function IndiaMap({ selectedState: controlledSelectedState, onStateSelect }) {
  const [internalSelectedState, setInternalSelectedState] = useState('Madhya Pradesh');
  const [tooltip, setTooltip] = useState({ visible: false, name: '', x: 0, y: 0 });
  const selectedState = controlledSelectedState || internalSelectedState;

  function handleStateSelect(stateName) {
    setInternalSelectedState(stateName);
    onStateSelect?.(stateName);
  }

  function getFill(stateName) {
    if (stateName === selectedState) return STATE_COLORS.selected;
    if (stateName === 'Madhya Pradesh' && selectedState !== 'Madhya Pradesh') return STATE_COLORS.mp;
    if (stateName === 'Jammu and Kashmir' || stateName === 'Ladakh') return STATE_COLORS.northernUnion;
    return STATE_COLORS.default;
  }

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 800, margin: '0 auto', padding: '1rem' }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4, color: '#1E293B' }}>India Map</h2>
      <p style={{ fontSize: 13, color: '#64748B', marginBottom: 16 }}>
        Click on any state — Madhya Pradesh is highlighted in blue.
      </p>

      {selectedState && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#FFF7ED',
            border: '1px solid #FDBA74',
            borderRadius: 8,
            padding: '6px 14px',
            marginBottom: 12,
            fontSize: 14,
            color: '#C2410C',
            fontWeight: 500,
          }}
        >
          <span>📍</span>
          <span>Selected: {selectedState}</span>
        </div>
      )}

      <div
        style={{
          border: '1px solid #E2E8F0',
          borderRadius: 12,
          overflow: 'hidden',
          background: '#F8FAFC',
          position: 'relative',
        }}
      >
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            center: [82.5, 22.5],
            scale: 1100,
          }}
          width={800}
          height={650}
          style={{ width: '100%', height: 'auto' }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const stateName = geo.properties.NAME_1 || geo.properties.name;
                const isSelected = stateName === selectedState;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => handleStateSelect(stateName)}
                    onMouseEnter={(event) => {
                      setTooltip({
                        visible: true,
                        name: stateName,
                        x: event.clientX,
                        y: event.clientY,
                      });
                    }}
                    onMouseLeave={() => setTooltip({ visible: false, name: '', x: 0, y: 0 })}
                    style={{
                      default: {
                        fill: getFill(stateName),
                        stroke: '#FFFFFF',
                        strokeWidth: 0.7,
                        outline: 'none',
                        cursor: 'pointer',
                      },
                      hover: {
                        fill: isSelected ? STATE_COLORS.selected : STATE_COLORS.hover,
                        stroke: '#FFFFFF',
                        strokeWidth: 0.7,
                        outline: 'none',
                        cursor: 'pointer',
                      },
                      pressed: {
                        fill: STATE_COLORS.selected,
                        outline: 'none',
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>

        {tooltip.visible && (
          <div
            style={{
              position: 'fixed',
              left: tooltip.x + 12,
              top: tooltip.y - 30,
              background: '#1E293B',
              color: '#F8FAFC',
              padding: '4px 10px',
              borderRadius: 6,
              fontSize: 12,
              pointerEvents: 'none',
              zIndex: 999,
              whiteSpace: 'nowrap',
            }}
          >
            {tooltip.name}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 20, marginTop: 12, fontSize: 12, color: '#64748B', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, background: STATE_COLORS.mp }} />
          Madhya Pradesh (default)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, background: STATE_COLORS.selected }} />
          Selected state
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, background: STATE_COLORS.default }} />
          Other states
        </div>
      </div>
    </div>
  );
}
