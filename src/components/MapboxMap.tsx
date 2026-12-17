import React from 'react';
import mapboxgl from 'mapbox-gl';
import { MapboxMapWithRuntime, type MapboxMapProps } from './MapboxMapWithRuntime';

export { getMapboxLanguage } from './MapboxMapWithRuntime';
export type {
  Coordinate,
  CoordinateGetter,
  MapBounds,
  MapboxMapOptions,
  MapboxMapProps,
  MapCenter,
  MapFitBoundsOptions,
  MapInstance,
  MapMarkerOptions,
  MapPadding,
  OnDragHandler,
  PinComponent,
  PinComponentProps
} from './MapboxMapWithRuntime';

/**
 * A component that renders a map with markers to show result locations using Mapbox GL.
 *
 * @remarks
 * For the map to work properly, be sure to include Mapbox GL stylesheet in the application.
 *
 * @example
 * For instance, user may add the following import statement in their application's index file
 * or in the file where `MapboxMap` is used:
 * `import 'mapbox-gl/dist/mapbox-gl.css';`
 *
 * @param input - {@link MapboxMapProps}
 * @returns A React element containing a Mapbox Map
 *
 * @public
 */
export function MapboxMap<T>(input: MapboxMapProps<T>): React.JSX.Element {
  const iframeWindow = input.iframeWindow as (Window & { mapboxgl?: typeof mapboxgl }) | undefined;
  const mapboxInstance = iframeWindow?.mapboxgl ?? mapboxgl;
  return <MapboxMapWithRuntime {...input} mapboxInstance={mapboxInstance} />;
}
