// ============================================================
// RESTAURANT DATA — Al-Bayt Group, Kuwait
// In production: replace these with Supabase/API fetches
// ============================================================

export const BRANCHES = ["Salmiya", "Kuwait City", "Hawalli", "Farwaniya", "Fintas"];

export const SALES_DATA = {
  today: {
    Salmiya: 1240, "Kuwait City": 980, Hawalli: 820, Farwaniya: 1050, Fintas: 730
  },
  yesterday: {
    Salmiya: 1310, "Kuwait City": 1020, Hawalli: 760, Farwaniya: 1080, Fintas: 690
  },
  targets: {
    Salmiya: 1400, "Kuwait City": 1100, Hawalli: 1000, Farwaniya: 1100, Fintas: 850
  },
  weekAvg: {
    Salmiya: 1280, "Kuwait City": 1010, Hawalli: 900, Farwaniya: 1070, Fintas: 760
  },
  trend7d: {
    Salmiya:      [1200, 1180, 1250, 1310, 1280, 1260, 1240],
    "Kuwait City":[1050, 1010,  990, 1020, 1000, 1015,  980],
    Hawalli:      [ 950,  920,  880,  760,  810,  790,  820],
    Farwaniya:    [1060, 1080, 1070, 1080, 1090, 1060, 1050],
    Fintas:       [ 780,  750,  740,  690,  710,  720,  730]
  },
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"]
};

export const INVENTORY_DATA = {
  Salmiya:       { chicken: 85, beef: 60, rice: 90, vegetables: 45, bread: 70, sauces: 55 },
  "Kuwait City": { chicken: 30, beef: 25, rice: 80, vegetables: 70, bread: 60, sauces: 40 },
  Hawalli:       { chicken: 55, beef: 80, rice: 35, vegetables: 20, bread: 45, sauces: 75 },
  Farwaniya:     { chicken: 90, beef: 75, rice: 85, vegetables: 65, bread: 80, sauces: 70 },
  Fintas:        { chicken: 40, beef: 45, rice: 60, vegetables: 80, bread: 25, sauces: 50 }
};

export const STAFF_DATA = {
  scheduled: { Salmiya: 12, "Kuwait City": 10, Hawalli: 9, Farwaniya: 11, Fintas: 10 },
  present:   { Salmiya: 11, "Kuwait City":  9, Hawalli: 7, Farwaniya: 11, Fintas:  9 },
  coverage:  {
    Salmiya: "adequate", "Kuwait City": "adequate",
    Hawalli: "understaffed", Farwaniya: "adequate", Fintas: "adequate"
  }
};

export const COMPLAINTS_DATA = {
  Salmiya:       { slowService: 2, wrongOrder: 1, coldFood: 0, cleanliness: 1, total: 4 },
  "Kuwait City": { slowService: 5, wrongOrder: 3, coldFood: 2, cleanliness: 1, total: 11 },
  Hawalli:       { slowService: 8, wrongOrder: 2, coldFood: 4, cleanliness: 3, total: 17 },
  Farwaniya:     { slowService: 1, wrongOrder: 0, coldFood: 1, cleanliness: 0, total: 2 },
  Fintas:        { slowService: 3, wrongOrder: 1, coldFood: 1, cleanliness: 2, total: 7 }
};

export const PRODUCTS_DATA = {
  Salmiya: [
    { name: "Mixed Grill",       sales: 85, margin: 42 },
    { name: "Chicken Machboos",  sales: 72, margin: 38 },
    { name: "Lamb Ouzi",         sales: 61, margin: 45 }
  ],
  "Kuwait City": [
    { name: "Chicken Machboos",  sales: 90, margin: 38 },
    { name: "Mixed Grill",       sales: 65, margin: 42 },
    { name: "Grilled Fish",      sales: 58, margin: 35 }
  ],
  Hawalli: [
    { name: "Chicken Machboos",  sales: 78, margin: 38 },
    { name: "Shawarma Plate",    sales: 70, margin: 30 },
    { name: "Lamb Stew",         sales: 45, margin: 40 }
  ],
  Farwaniya: [
    { name: "Mixed Grill",       sales: 95, margin: 42 },
    { name: "Lamb Ouzi",         sales: 80, margin: 45 },
    { name: "Chicken Machboos",  sales: 75, margin: 38 }
  ],
  Fintas: [
    { name: "Shawarma Plate",    sales: 65, margin: 30 },
    { name: "Chicken Machboos",  sales: 55, margin: 38 },
    { name: "Grilled Fish",      sales: 48, margin: 35 }
  ]
};

export const RATINGS_DATA = {
  Salmiya: 4.3, "Kuwait City": 3.8, Hawalli: 3.4, Farwaniya: 4.5, Fintas: 4.1
};

// ---- Derived KPIs used by dashboard cards ----
export const TOTAL_TODAY = Object.values(SALES_DATA.today).reduce((a, b) => a + b, 0);
export const TOTAL_YESTERDAY = Object.values(SALES_DATA.yesterday).reduce((a, b) => a + b, 0);
export const TOTAL_COMPLAINTS = Object.values(COMPLAINTS_DATA).reduce((a, b) => a + b.total, 0);
export const AVG_RATING = (Object.values(RATINGS_DATA).reduce((a, b) => a + b, 0) / BRANCHES.length).toFixed(1);

export const ALERTS = [
  { branch: "Kuwait City", type: "inventory", message: "Chicken & beef critically low (<30%)" },
  { branch: "Hawalli",     type: "staff",     message: "2 staff absent — understaffed at peak hours" },
  { branch: "Hawalli",     type: "complaints", message: "17 complaints this week — highest across group" }
];
