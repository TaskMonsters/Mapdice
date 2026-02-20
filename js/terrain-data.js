/**
 * Terrain Data - Map Dice Categories and Values by Genre
 * Each genre has 6 terrain categories with infrastructure and natural landmarks
 */

const GENRES = [
  { id: 'fantasy', name: 'Fantasy', icon: '🧙' },
  { id: 'scifi', name: 'Sci-Fi', icon: '🚀' },
  { id: 'horror', name: 'Horror', icon: '👻' },
  { id: 'thriller', name: 'Thriller', icon: '🔍' }
];

const TERRAIN_DATA = {
  fantasy: {
    settlements: {
      name: "Settlements",
      color: "#dc2626",
      icon: "🏰",
      values: [
        { emoji: "🏰", text: "Castle" },
        { emoji: "🏛️", text: "Fortress" },
        { emoji: "🏘️", text: "Village" },
        { emoji: "🕌", text: "Temple" },
        { emoji: "🏠", text: "Tavern" },
        { emoji: "🏪", text: "Market" }
      ]
    },
    
    agriculture: {
      name: "Agriculture",
      color: "#eab308",
      icon: "🌾",
      values: [
        { emoji: "🌾", text: "Wheat Fields" },
        { emoji: "🚜", text: "Farmland" },
        { emoji: "🐄", text: "Pasture" },
        { emoji: "🌻", text: "Sunflower Fields" },
        { emoji: "🐑", text: "Sheep Herds" },
        { emoji: "🌱", text: "Orchards" }
      ]
    },
    
    terrain: {
      name: "Terrain",
      color: "#a16207",
      icon: "⛰️",
      values: [
        { emoji: "⛰️", text: "Hills" },
        { emoji: "🏔️", text: "High Plateau" },
        { emoji: "🗻", text: "Mesa" },
        { emoji: "🪨", text: "Rocky Terrain" },
        { emoji: "🏜️", text: "Desert" },
        { emoji: "🌄", text: "Mountain Foothills" }
      ]
    },
    
    peaks: {
      name: "Peaks",
      color: "#6366f1",
      icon: "🏔️",
      values: [
        { emoji: "🏔️", text: "Snow Peak" },
        { emoji: "⛰️", text: "Mountain Range" },
        { emoji: "🗻", text: "Volcanic Peak" },
        { emoji: "🌋", text: "Active Volcano" },
        { emoji: "❄️", text: "Glacier" },
        { emoji: "🪨", text: "Rocky Mountain" }
      ]
    },
    
    water: {
      name: "Water",
      color: "#0ea5e9",
      icon: "🌊",
      values: [
        { emoji: "🌊", text: "Ocean" },
        { emoji: "🏞️", text: "River" },
        { emoji: "💧", text: "Lake" },
        { emoji: "🌫️", text: "Swamp" },
        { emoji: "🏞️", text: "Marsh" },
        { emoji: "⛲", text: "Spring" }
      ]
    },
    
    forests: {
      name: "Forests",
      color: "#16a34a",
      icon: "🌲",
      values: [
        { emoji: "🌲", text: "Pine Forest" },
        { emoji: "🌳", text: "Deciduous Forest" },
        { emoji: "🌴", text: "Jungle" },
        { emoji: "🌲", text: "Dark Forest" },
        { emoji: "🌳", text: "Ancient Forest" },
        { emoji: "🌴", text: "Tropical Forest" }
      ]
    }
  },

  scifi: {
    settlements: {
      name: "Settlements",
      color: "#00d9ff",
      icon: "🏙️",
      values: [
        { emoji: "🏙️", text: "Megacity" },
        { emoji: "🏢", text: "Corporate Tower" },
        { emoji: "🛸", text: "Space Station" },
        { emoji: "🏗️", text: "Research Facility" },
        { emoji: "🏭", text: "Industrial Complex" },
        { emoji: "🏠", text: "Hab Module" }
      ]
    },
    
    technology: {
      name: "Technology",
      color: "#8b5cf6",
      icon: "🤖",
      values: [
        { emoji: "🤖", text: "Robot Factory" },
        { emoji: "⚙️", text: "Machinery" },
        { emoji: "🔬", text: "Lab" },
        { emoji: "📡", text: "Comms Tower" },
        { emoji: "🔋", text: "Power Plant" },
        { emoji: "💻", text: "Data Center" }
      ]
    },
    
    terrain: {
      name: "Terrain",
      color: "#f59e0b",
      icon: "🪐",
      values: [
        { emoji: "🪐", text: "Alien Planet" },
        { emoji: "🌑", text: "Moon Base" },
        { emoji: "☄️", text: "Asteroid Field" },
        { emoji: "🌌", text: "Nebula" },
        { emoji: "🪨", text: "Rocky Terrain" },
        { emoji: "🌋", text: "Volcanic Region" }
      ]
    },
    
    infrastructure: {
      name: "Infrastructure",
      color: "#ec4899",
      icon: "🛣️",
      values: [
        { emoji: "🛣️", text: "Highway" },
        { emoji: "🚀", text: "Launch Pad" },
        { emoji: "🌉", text: "Bridge" },
        { emoji: "🛰️", text: "Satellite" },
        { emoji: "🚁", text: "Landing Zone" },
        { emoji: "⚡", text: "Energy Grid" }
      ]
    },
    
    water: {
      name: "Water",
      color: "#06b6d4",
      icon: "💧",
      values: [
        { emoji: "💧", text: "Water Reserves" },
        { emoji: "🌊", text: "Liquid Ocean" },
        { emoji: "❄️", text: "Ice Caps" },
        { emoji: "⛲", text: "Geysers" },
        { emoji: "🏞️", text: "Artificial Lake" },
        { emoji: "🌫️", text: "Vapor Clouds" }
      ]
    },
    
    wasteland: {
      name: "Wasteland",
      color: "#78350f",
      icon: "☢️",
      values: [
        { emoji: "☢️", text: "Radiation Zone" },
        { emoji: "💀", text: "Toxic Waste" },
        { emoji: "🔥", text: "Lava Fields" },
        { emoji: "🌪️", text: "Storm Zone" },
        { emoji: "🏚️", text: "Ruins" },
        { emoji: "⚫", text: "Void" }
      ]
    }
  },

  horror: {
    settlements: {
      name: "Settlements",
      color: "#7c2d12",
      icon: "🏚️",
      values: [
        { emoji: "🏚️", text: "Haunted House" },
        { emoji: "🏛️", text: "Abandoned Mansion" },
        { emoji: "🏘️", text: "Cursed Village" },
        { emoji: "🕌", text: "Desecrated Temple" },
        { emoji: "🏪", text: "Eerie Store" },
        { emoji: "🏨", text: "Haunted Hotel" }
      ]
    },
    
    undead: {
      name: "Undead",
      color: "#1f2937",
      icon: "👻",
      values: [
        { emoji: "👻", text: "Ghosts" },
        { emoji: "🧟", text: "Zombies" },
        { emoji: "🧛", text: "Vampires" },
        { emoji: "💀", text: "Skeletons" },
        { emoji: "👹", text: "Demons" },
        { emoji: "🕷️", text: "Creatures" }
      ]
    },
    
    terrain: {
      name: "Terrain",
      color: "#4b5563",
      icon: "🌫️",
      values: [
        { emoji: "🌫️", text: "Fog" },
        { emoji: "🌑", text: "Darkness" },
        { emoji: "⚰️", text: "Graveyard" },
        { emoji: "🌲", text: "Dark Forest" },
        { emoji: "🏜️", text: "Barren Land" },
        { emoji: "🪨", text: "Desolate Rock" }
      ]
    },
    
    structures: {
      name: "Structures",
      color: "#8b0000",
      icon: "⛪",
      values: [
        { emoji: "⛪", text: "Church" },
        { emoji: "🏰", text: "Dark Castle" },
        { emoji: "🕳️", text: "Crypt" },
        { emoji: "🏚️", text: "Basement" },
        { emoji: "🔱", text: "Altar" },
        { emoji: "🪦", text: "Tomb" }
      ]
    },
    
    water: {
      name: "Water",
      color: "#1e3a8a",
      icon: "🌊",
      values: [
        { emoji: "🌊", text: "Murky Water" },
        { emoji: "🏞️", text: "Stagnant River" },
        { emoji: "💧", text: "Poisoned Lake" },
        { emoji: "🌫️", text: "Misty Bog" },
        { emoji: "🏞️", text: "Cursed Marsh" },
        { emoji: "⛲", text: "Bloody Spring" }
      ]
    },
    
    corruption: {
      name: "Corruption",
      color: "#6b21a8",
      icon: "☠️",
      values: [
        { emoji: "☠️", text: "Death" },
        { emoji: "🔴", text: "Blood" },
        { emoji: "🕷️", text: "Infestation" },
        { emoji: "🌑", text: "Shadow" },
        { emoji: "💀", text: "Decay" },
        { emoji: "⚫", text: "Void" }
      ]
    }
  },

  thriller: {
    settlements: {
      name: "Settlements",
      color: "#1e293b",
      icon: "🏢",
      values: [
        { emoji: "🏢", text: "Office Building" },
        { emoji: "🏛️", text: "Government Building" },
        { emoji: "🏪", text: "Shopping Center" },
        { emoji: "🏨", text: "Hotel" },
        { emoji: "🏥", text: "Hospital" },
        { emoji: "🏦", text: "Bank" }
      ]
    },
    
    infrastructure: {
      name: "Infrastructure",
      color: "#334155",
      icon: "🛣️",
      values: [
        { emoji: "🛣️", text: "Highway" },
        { emoji: "🚂", text: "Train Station" },
        { emoji: "✈️", text: "Airport" },
        { emoji: "🌉", text: "Bridge" },
        { emoji: "🚇", text: "Underground" },
        { emoji: "⚡", text: "Power Lines" }
      ]
    },
    
    terrain: {
      name: "Terrain",
      color: "#64748b",
      icon: "🌆",
      values: [
        { emoji: "🌆", text: "Urban Area" },
        { emoji: "🌃", text: "Downtown" },
        { emoji: "🏙️", text: "City Skyline" },
        { emoji: "🏞️", text: "Countryside" },
        { emoji: "🌲", text: "Forest" },
        { emoji: "🏜️", text: "Wasteland" }
      ]
    },
    
    danger: {
      name: "Danger",
      color: "#dc2626",
      icon: "⚠️",
      values: [
        { emoji: "⚠️", text: "Warning" },
        { emoji: "🔫", text: "Weapons" },
        { emoji: "💣", text: "Explosives" },
        { emoji: "🔥", text: "Fire" },
        { emoji: "☠️", text: "Hazard" },
        { emoji: "🚨", text: "Alarm" }
      ]
    },
    
    surveillance: {
      name: "Surveillance",
      color: "#7c3aed",
      icon: "📹",
      values: [
        { emoji: "📹", text: "Cameras" },
        { emoji: "📡", text: "Tracking" },
        { emoji: "🔍", text: "Investigation" },
        { emoji: "🕵️", text: "Detective" },
        { emoji: "📞", text: "Communications" },
        { emoji: "🔐", text: "Security" }
      ]
    },
    
    hideouts: {
      name: "Hideouts",
      color: "#1e1b4b",
      icon: "🏚️",
      values: [
        { emoji: "🏚️", text: "Abandoned Building" },
        { emoji: "🏭", text: "Factory" },
        { emoji: "🏚️", text: "Warehouse" },
        { emoji: "🏚️", text: "Underground Lair" },
        { emoji: "🏚️", text: "Safe House" },
        { emoji: "🏚️", text: "Secret Base" }
      ]
    }
  }
};

// Get terrain data for a specific genre
const getGenreData = (genreId) => {
  return TERRAIN_DATA[genreId] || TERRAIN_DATA.fantasy;
};

// Get all genres
const getAllGenres = () => GENRES;
