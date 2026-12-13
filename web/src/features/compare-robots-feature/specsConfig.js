// Each spec's label/description i18n keys are the last segment of its field path
// (e.g. 'cleaningFeatures.suctionPower' -> t('suctionPower'), t('suctionPowerDesc')).
// `icon` is a Font Awesome class shown next to the label / section title.
// `robotPageOnly` specs are left out of the compare table.
export const robotSpecsConfig = [
  // General specifications
  { section: 'navigationMapping', icon: 'fa-regular fa-compass' },
  { field: 'mapping', icon: 'fa-solid fa-map-location-dot' },
  { field: 'mappingSensorType', icon: 'fa-solid fa-satellite-dish' },
  { field: 'highPrecisionMap', icon: 'fa-solid fa-layer-group' },
  { field: 'ai', icon: 'fa-solid fa-brain' },
  { field: 'noiseLevel', unit: 'dB', icon: 'fa-solid fa-volume-high' },
  { field: 'sideBrushes', icon: 'fa-solid fa-fan' },
  { field: 'voicePrompts', icon: 'fa-regular fa-comment-dots' },

  // Cleaning Features
  { section: 'cleaningFeatures', icon: 'fa-solid fa-broom' },
  { field: 'cleaningFeatures.suctionPower', unit: 'Pa', icon: 'fa-solid fa-wind' },
  { field: 'cleaningFeatures.cleaningArea', unit: 'm²', icon: 'fa-solid fa-vector-square' },
  { field: 'cleaningFeatures.dustbinCapacity', unit: 'ml', icon: 'fa-regular fa-trash-can' },
  { field: 'cleaningFeatures.disposableDustBagCapacity', unit: 'L', icon: 'fa-solid fa-bag-shopping' },
  { field: 'cleaningFeatures.autoDirtDisposal', icon: 'fa-solid fa-recycle' },
  { field: 'cleaningFeatures.barrierCrossHeight', unit: 'mm', icon: 'fa-solid fa-stairs' },
  { field: 'cleaningFeatures.hepaFilter', icon: 'fa-solid fa-filter' },
  { field: 'cleaningFeatures.washableFilter', icon: 'fa-solid fa-soap' },

  // Mopping Features
  { section: 'moppingFeatures', icon: 'fa-solid fa-droplet' },
  { field: 'moppingFeatures.wetMopping', icon: 'fa-solid fa-droplet' },
  { field: 'moppingFeatures.electricWaterFlowControl', icon: 'fa-solid fa-faucet-drip' },
  { field: 'moppingFeatures.waterTankCapacity', unit: 'ml', icon: 'fa-solid fa-bottle-water' },
  { field: 'moppingFeatures.vibratingMoppingPad', icon: 'fa-solid fa-wave-square' },
  { field: 'moppingFeatures.autoMopLifting', icon: 'fa-solid fa-arrow-up-from-bracket' },
  { field: 'moppingFeatures.autoWaterTankRefilling', icon: 'fa-solid fa-faucet' },
  { field: 'moppingFeatures.autoMopWashing', icon: 'fa-solid fa-hands-bubbles' },
  { field: 'moppingFeatures.spinningMops', icon: 'fa-solid fa-rotate', robotPageOnly: true },
  { field: 'moppingFeatures.washingMopsWithWarmWater', icon: 'fa-solid fa-temperature-high', robotPageOnly: true },
  { field: 'moppingFeatures.dryingTheMops', icon: 'fa-solid fa-sun', robotPageOnly: true },
  { field: 'moppingFeatures.automaticDetergentDosing', icon: 'fa-solid fa-pump-soap', robotPageOnly: true },
  { field: 'moppingFeatures.rollerMop', icon: 'fa-solid fa-toilet-paper', robotPageOnly: true },

  // Battery
  { section: 'battery', icon: 'fa-solid fa-battery-half' },
  { field: 'battery.batteryCapacity', unit: 'mAh', icon: 'fa-solid fa-battery-full' },
  // { field: 'battery.batteryLife', unit: 'min' },
  // { field: 'battery.chargingTime', unit: 'min' },
  // { field: 'battery.ratedPower', unit: 'W' },

  // Control
  { section: 'control', icon: 'fa-solid fa-gear' },
  // { field: 'control.scheduling' },
  { field: 'control.wifiSmartphoneApp', icon: 'fa-solid fa-mobile-screen' },
  { field: 'control.wifiFrequencyBand', unit: 'GHz', icon: 'fa-solid fa-wifi' },
  { field: 'control.amazonAlexaSupport', icon: 'fa-brands fa-amazon' },
  { field: 'control.googleAssistantSupport', icon: 'fa-brands fa-google' },
  { field: 'control.magneticVirtualWalls', icon: 'fa-solid fa-magnet' },

  // App Features
  { section: 'appFeatures', icon: 'fa-solid fa-mobile-screen-button' },
  { field: 'appFeatures.realTimeTracking', icon: 'fa-solid fa-location-crosshairs' },
  { field: 'appFeatures.digitalBlockedAreas', icon: 'fa-solid fa-ban' },
  { field: 'appFeatures.zonedCleaning', icon: 'fa-solid fa-draw-polygon' },
  { field: 'appFeatures.multiFloorMaps', icon: 'fa-solid fa-building' },
  { field: 'appFeatures.selectedRoomCleaning', icon: 'fa-solid fa-door-open' },
  { field: 'appFeatures.noMopZones', icon: 'fa-solid fa-droplet-slash' },

  // Sensor
  { section: 'sensor', icon: 'fa-solid fa-tower-broadcast' },
  { field: 'sensor.carpetBoost', icon: 'fa-solid fa-rug' },
  { field: 'sensor.cliffSensor', icon: 'fa-solid fa-person-falling' },

  // Other Specifications
  { section: 'otherSpecifications', icon: 'fa-solid fa-circle-info' },
  { field: 'otherSpecifications.weight', unit: 'kg', icon: 'fa-solid fa-weight-hanging' },
  { field: 'otherSpecifications.width', unit: 'cm', icon: 'fa-solid fa-arrows-left-right' },
  { field: 'otherSpecifications.height', unit: 'cm', icon: 'fa-solid fa-arrows-up-down' },
  { field: 'otherSpecifications.releaseDate', custom: 'releaseDate', icon: 'fa-regular fa-calendar' },

  // Dock Specifications
  { section: 'dockSpecifications', icon: 'fa-solid fa-house-chimney' },
  { field: 'dockSpecifications.weight', unit: 'kg', icon: 'fa-solid fa-weight-hanging' },
  { field: 'dockSpecifications.width', unit: 'cm', icon: 'fa-solid fa-arrows-left-right' },
  { field: 'dockSpecifications.height', unit: 'cm', icon: 'fa-solid fa-arrows-up-down' }
];

export const specsConfig = robotSpecsConfig.filter((spec) => !spec.robotPageOnly);

export const specKey = (field) => field.split('.').pop();

export const getFieldByPath = (obj, path) =>
  path.split('.').reduce((value, key) => (value && typeof value === 'object' ? value[key] : null), obj) ?? null;
