export type Sale = {
  id: string;
  product: string;
  date: string;
  amount: number;
};

export type Client = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  color: string;
  sales: Sale[];
};

export const clients: Client[] = [
  {
    id: 'c1',
    name: 'Aysel Mammadova',
    company: 'Azercell Tech',
    email: 'aysel@azercelltech.az',
    phone: '+994 50 123 45 67',
    color: '#3c87f7',
    sales: [
      { id: 's1', product: 'MacBook Pro 14"', date: '2026-11-28', amount: 1999 },
      { id: 's2', product: 'iPhone 15 Pro', date: '2026-11-20', amount: 1099 },
      { id: 's3', product: 'AirPods Pro 2', date: '2026-11-12', amount: 249 },
      { id: 's4', product: 'Dell XPS 13', date: '2026-10-30', amount: 1299 },
      { id: 's5', product: 'Logitech MX Master 3S', date: '2026-10-18', amount: 99 },
      { id: 's6', product: 'Sony WH-1000XM5', date: '2026-10-05', amount: 349 },
    ],
  },
  {
    id: 'c2',
    name: 'Elvin Karimov',
    company: 'Baku Digital',
    email: 'elvin@bakudigital.az',
    phone: '+994 55 234 56 78',
    color: '#f59e0b',
    sales: [
      { id: 's7', product: 'Samsung Galaxy S24 Ultra', date: '2026-11-25', amount: 1199 },
      { id: 's8', product: 'Apple Watch Series 9', date: '2026-11-14', amount: 399 },
      { id: 's9', product: 'AirPods Pro 2', date: '2026-10-29', amount: 249 },
      { id: 's10', product: 'Logitech MX Master 3S', date: '2026-10-11', amount: 99 },
    ],
  },
  {
    id: 'c3',
    name: 'Nigar Rzayeva',
    company: 'Caspian Soft',
    email: 'nigar@caspiansoft.az',
    phone: '+994 70 345 67 89',
    color: '#10b981',
    sales: [
      { id: 's11', product: 'MacBook Pro 14"', date: '2026-11-22', amount: 1999 },
      { id: 's12', product: 'Sony WH-1000XM5', date: '2026-11-02', amount: 349 },
      { id: 's13', product: 'Apple Watch Series 9', date: '2026-10-19', amount: 399 },
    ],
  },
  {
    id: 'c4',
    name: 'Tural Aliyev',
    company: 'Nova Systems',
    email: 'tural@novasystems.az',
    phone: '+994 51 456 78 90',
    color: '#ef4444',
    sales: [
      { id: 's14', product: 'Dell XPS 13', date: '2026-11-18', amount: 1299 },
      { id: 's15', product: 'iPhone 15 Pro', date: '2026-10-25', amount: 1099 },
    ],
  },
  {
    id: 'c5',
    name: 'Leyla Hasanova',
    company: 'Green Office',
    email: 'leyla@greenoffice.az',
    phone: '+994 77 567 89 01',
    color: '#8b5cf6',
    sales: [
      { id: 's16', product: 'Logitech MX Master 3S', date: '2026-11-08', amount: 99 },
      { id: 's17', product: 'AirPods Pro 2', date: '2026-10-22', amount: 249 },
      { id: 's18', product: 'Sony WH-1000XM5', date: '2026-10-08', amount: 349 },
    ],
  },
];

export function getClientTotal(client: Client) {
  return client.sales.reduce((sum, s) => sum + s.amount, 0);
}

export function formatMoney(value: number) {
  return `$${value.toLocaleString('en-US')}`;
}