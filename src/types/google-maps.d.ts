declare global {
  interface Window {
    google: {
      maps: {
        Map: new (mapDiv: HTMLElement, opts?: any) => any;
        Marker: new (opts?: any) => any;
        InfoWindow: new (opts?: any) => any;
        Animation: {
          DROP: any;
          BOUNCE: any;
        };
      };
    };
  }
}

export {};