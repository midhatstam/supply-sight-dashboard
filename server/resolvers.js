import {kpis, products, warehouses} from './data.js';

export const resolvers = {
  Query: {
    products: (_, { search, status, warehouse }) => {
      let filteredProducts = [...products];
      
      if (warehouse) {
        filteredProducts = filteredProducts.filter(product => 
          product.warehouse === warehouse
        );
      }
      
      if (search) {
        const searchLower = search.toLowerCase();
        filteredProducts = filteredProducts.filter(product => {
          const nameMatch = product.name.toLowerCase().includes(searchLower);
          const skuMatch = product.sku.toLowerCase().includes(searchLower);
          const idMatch = product.id.toLowerCase().includes(searchLower);
          return nameMatch || skuMatch || idMatch;
        });
      }
      
      if (status) {
        switch (status.toLowerCase()) {
          case 'healthy':
            filteredProducts = filteredProducts.filter(product => product.stock > product.demand);
            break;
          case 'low':
            filteredProducts = filteredProducts.filter(product => product.stock === product.demand);
            break;
          case 'critical':
            filteredProducts = filteredProducts.filter(product => product.stock < product.demand);
            break;
          default:
            break;
        }
      }
      
      return filteredProducts;
    },
    
    warehouses: () => {
      return warehouses;
    },
    
    kpis: (_, { range }) => {
      const today = new Date();
      let daysBack = 30;
      
      switch (range.toLowerCase()) {
        case 'last_7_days':
          daysBack = 7;
          break;
        case 'last_14_days':
          daysBack = 14;
          break;
        case 'last_30_days':
          daysBack = 30;
          break;
        case 'last_90_days':
          daysBack = 90;
          break;
        default:
          daysBack = 30;
      }
      
      const cutoffDate = new Date(today);
      cutoffDate.setDate(cutoffDate.getDate() - daysBack);
      return kpis.filter(kpi => new Date(kpi.date) >= cutoffDate);
    }
  },
  
  Mutation: {
    updateDemand: (_, { id, demand }) => {
      const productIndex = products.findIndex(product => product.id === id);
      if (productIndex === -1) {
        throw new Error(`Product with id ${id} not found`);
      }
      products[productIndex].demand = demand;
      return products[productIndex];
    },
    
    transferStock: (_, { id, from, to, qty }) => {
      const productIndex = products.findIndex(product => product.id === id);
      if (productIndex === -1) {
        throw new Error(`Product with id ${id} not found`);
      }
      
      const product = products[productIndex];
      if (product.warehouse !== from) {
        throw new Error(`Product is not in warehouse ${from}. Current warehouse: ${product.warehouse}`);
      }
      
      if (product.stock < qty) {
        throw new Error(`Insufficient stock. Available: ${product.stock}, Requested: ${qty}`);
      }
      
      if (qty === product.stock) {
        product.warehouse = to;
      } else {
        product.stock -= qty;
      }
      return product;
    }
  }
};
