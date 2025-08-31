export const warehouses = [
  { code: "BLR-A", name: "Warehouse A", city: "London", country: "United Kingdom" },
  { code: "DEL-B", name: "Warehouse B", city: "New York", country: "United States" },
  { code: "PNQ-C", name: "Warehouse C", city: "Paris", country: "France" },
  { code: "MUM-D", name: "Warehouse D", city: "Tokyo", country: "Japan" }
];

export const products = [
  { id: "P-1001", name: "12mm Hex Bolt", sku: "HEX-12-100", warehouse: "BLR-A", stock: 180, demand: 120 },
  { id: "P-1002", name: "Steel Washer", sku: "WSR-08-500", warehouse: "BLR-A", stock: 50, demand: 80 },
  { id: "P-1003", name: "M8 Nut", sku: "NUT-08-200", warehouse: "PNQ-C", stock: 80, demand: 80 },
  { id: "P-1004", name: "Bearing 608ZZ", sku: "BRG-608-50", warehouse: "DEL-B", stock: 24, demand: 120 },
  { id: "P-1005", name: "Steel Rod 10mm", sku: "ROD-10-300", warehouse: "MUM-D", stock: 150, demand: 90 },
  { id: "P-1006", name: "Aluminum Sheet", sku: "ALU-SHT-200", warehouse: "BLR-A", stock: 75, demand: 100 }
];

const generateKPIs = () => {
  const kpis = [];
  const today = new Date();
  
  for (let i = 89; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const seasonalFactor = 1 + 0.3 * Math.sin((dayOfYear / 365) * 2 * Math.PI);
    
    const weekCycle = Math.sin((i / 7) * 2 * Math.PI) * 50;
    const stockTrend = 400 - (i * 2) + weekCycle + (Math.random() * 60 - 30);
    const stock = Math.max(50, Math.floor(stockTrend * seasonalFactor));
    
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const weekendFactor = isWeekend ? 0.7 : 1.2;
    const demandBase = 200 + Math.sin((i / 14) * 2 * Math.PI) * 80;
    const demand = Math.max(20, Math.floor(demandBase * seasonalFactor * weekendFactor + (Math.random() * 40 - 20)));
    
    kpis.push({
      date: date.toISOString().split('T')[0],
      stock: stock,
      demand: demand
    });
  }
  
  return kpis.reverse();
};

export const kpis = generateKPIs();
