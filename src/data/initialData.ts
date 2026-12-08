import {
  AutoReplyRule,
  BusinessSettings,
  Campaign,
  ChatThread,
  Customer,
  NotificationItem,
  Order,
  Product,
} from '../types';

export const ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDJvyVqqrbxKwVWm5LvH32VJp6G100DW0aiIn-5X6KExTyOmJTEs8I6nFJsbqHRm1EgSJjo_3-l1ffs4dXrCEVvoVY1nnoWfUfusLoJqyGl_0DHY93xGg37-Q08hFE_dfy9YKsVpJfZ_9nfGRFyhUeZHof8UslW6BiYHEKvlJAdyTAkAT9G7SMG1QV0FzIuH2rQzuivfBp_5XMYWNUpAg-KSeTf2veP3M7LTMdE4zMvE-waQWY5NVymlOLR',
  avatarSarah:
    'https://lh3.googleusercontent.com/aida/ALJJyrBxqhHUNWfoTMM9PL15LKfnPJs9wMuGn9GWwgX01XcTPuUh4_4FZx5o4p1yqhIXfMRtiegHSobdEVQuw76tB7KpUo1IwxVdEWneR-fghTEby3F2YFddqZMKiI_hzfkxPjQe3kb2uV4kmZPn5Wb_rapHkoPVXiu_gYz4iCjYc4dz40FpIGZl75MZzQunXaJInqDbtRMW5RFuOJ65zDkXgRSxQGhKZSkFNFp9SZMXgcgDzvwe_lBKXA',
  avatarAyesha:
    'https://lh3.googleusercontent.com/aida/ALJJyrAERoLBK6UalYc5JuwQ7Gs0OPbNrw8CpX38yifAH6y3YnBU3C1vGrcbBS3AtsFWqx2ZBh0B3SscLtwI73CqJsz_CAqaa78q2NRHArpsoOnVcTR_XdifA7hnvosr6W0L9phcU7NiMOegEIHMv3voxtIbnTegA8BtMVE3OlKYzDW7_iQAZHl2M-wX-z2uQ0GpvA6H386MCHFvjjfOeY6-9tJfBW07DlPNsIbRadMrL6W_P3Ede4NBYFCq',
  avatarFatima:
    'https://lh3.googleusercontent.com/aida/ALJJyrB4oTfzyKRk_b1U96CC5Fnw3jivyKY7jVXS0Zh62fsTzLJ2v12GYvs4gPCWRL2-mxIzs97dv5M-CM6MWrs3MJaRF9Z-XIUy32777Zvf2j0dJ5rBIuWsZGJMa1eGvLeJQHJGGP3RuUKlok6PzCUwJRIi9kvOcD8R3wNVboLkz_Az3uybJC9c_wPD9jBR3aLhcxFpoxR4soRr_LiSk4QWXnX1o_rWeFwg5XxOXurwK26LPEHJB4J36VCG',
  avatarHira:
    'https://lh3.googleusercontent.com/aida/ALJJyrBS_yn0GnVCBAlGA2m9GO95S7yLsdHV727jPVoV_khU0dZCzu5bUx6xPN6MRQ3sSNodAUJDbRmyektpJCOijq8iN_svud14PTc6CIG3WfQeGmwd3pWoaHbiZe90mMGEJizNEpXa0duN1Z63p5tW9aXv3hz85s0rUZqgOyeJMSEQ2p2yqVdjXYdxT0NHWwD99ceXvUPfT_ugsPB1Bz6AMvsNUXbHeachAAPJ4ZD_eFXmrnogxppk',
  chocolateFudgeCake:
    'https://lh3.googleusercontent.com/aida/ALJJyrDm-OBzlh7ba9FJNc_wHzVxxPzanhFcvCb3u53Ny9qSRd3aRmqOR3NImjgz53VG5V_5GhFbU0PsdSUJe5lEu73haZiS1w1pc2QHUPCq2Kz6bKCiu5VhwaAcc_H2sD1XY-_3vRY69J1qneTDyj4tlarMZGMrlPfq6S5pZKgq81iOM4A_K_i1gx7wVxBUbyIAJJ6yUOTXQ7qC9adNW3jEs204YSWRpWBlzB8ML7rdOoKnkFmJkSYUQCTDg_frvx9g-yCup5C_fFw',
  redVelvetCake:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMbYlrPhrBlxlSi5-J44D3PeDAAhhjksZSMea5brUJsDS-yuolqvYFxsLej3MAJ3hf4lE4oZ6GaOUDHyG6FVsPipiSsxnInvnMjKHZI1yOUhBqD9PZX1S2Jl0AjP2ZpDWhvvd4auWgdfnD8cMqGiI0bMf9rqxYILeUw82Ui7bljlkohhQ_Ue42VbV88Asr-OpwnBtkjMieE_1mhjS0SmA3-HrwA9-Q02uIcz_EIPxB9qBchbMguua894JdgPmKybnz',
  vanillaBirthdayCake:
    'https://lh3.googleusercontent.com/aida/ALJJyrCII8ubPpXJkRr-6BdTd5Iz1xBrroMY_wDaNlWnVEPEYRcOWkDOZ5wd8DF8LPJy5tBl34knmZUwzDmN6O21U8qoDW3NhFJao0xTR55bfjWYaYORXwJaYQ29mtHHJ-ryfa2Wm_KUAXGWb91oxvj6ZPE19w1TCJIRzmOuWErrhDpaILpH0uczK7Ju8WCngPxj6URI6E0wixoZQ3VNow8_z5PMDjt1YWErkihrknghJ85ugYjQf4Tso0W1OCso82EKPVVEAHAPIzWr',
  chocolateCupcakes:
    'https://lh3.googleusercontent.com/aida/ALJJyrCK5NvoKQLfsH4lMFZyVFJ6QKaxQrwrCPkkZIL7V8wIPGnojj9dIdTzbnF58-QN_-9JwpNL68vAaLSwb6Xy0VBFI590IghQhXh8yOl_CJ3L5txxflOst8uWSATODW2U2T-MzseFONqFYv7HwyaRC-JGjY0CWkR5Ih9h_RW2tXNUv3vB_mm55rFhZuQM5eNdTIqFT83Bb-UdDeJsKyJdUwV0zm_fOrooSnJuRkWAv-cRZWWtW4NEX3cThb0bOZHi7nf4-Zk_',
  fudgyBrownies:
    'https://lh3.googleusercontent.com/aida/ALJJyrC9R6tuOqk90iTUgT3Hnj1T730pKub45SmQ4gLnP3_BvM1ChXgGQqxf4u_w8rRi72FmttwultnL5QwHx8-sn19mRc-n8KGMEwnhxY_kdkB-aQO7tBv_ImGC9atX5I5LI8WX-K6bVmpD4EqhS2EdWMsFSbmr6Hag_rMKlI4QTNejix2Fib1IE24r3oiPg-gvppuo0A4N5G14Zbnrr6Qd2ceX4_x68hZGtwtQT4QjfIXKzmI9Dkxvk-3MiVPC7qv9H6U',
  chocolateChipCookies:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLhqtqGnj_3pHfU4cScFhE7UPLUqAg6P2CYfpuIODSZG0T7qf5fMxelcYZJS--xF-KjOvEJPEhWIKdkXLdcoEqi83Bl_T-gDyPa07OSUjO3iK8Ua8Xc-Gmr1AbVnBzfVb3wAmlNxOai8R0seeF1zht_ZHn2_xlM0H4OL52dTBWCFXdFtlU6hpcWz8xGLdjRW8nYvA0sCl8nM7IPG6anL9xDxbfkY2TmyBanhADBmo80HmLqe8IyngOWNKCN6jZmklV4_mwDsbC0Q',
  classicCheesecake:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLZkpv4Ws7iIgDwOTRVw6b0k6wXgkDU_-y9TyEX_N61w7sghNLvr9UrJfFisgixuXPQIGOkptCxd7HB5ebo1e7puOJwqyRMbHGRjuN4VHx_H0d-9vANa1ywJm_3MqSVgyY30aszacgPYmwM6QlXj1dIh-cgNQXo3Xo-klEcbDAbhZbd0k6-zBpRllOdYe5dh0MDOkuhAeWWvyM5GJI6CFkl0v95Ojqs7KZDbXEjn_Qou8kF4sCpCZwc94WnITlIR2B-Qsn',
  assortedDessertBox:
    'https://lh3.googleusercontent.com/aida/ALJJyrAgkCD5qMApdlFYiF8PIQQeRGew0sdm74PhREO1du0FwJktLA9l7ts-_YCxaSMhmCL_DnIYBqaS3L5LBb1NaR_zMBpU4KvYdZ5gPVgpDy6IVywmJ9j_pLFreh9TlGuxH4GXtPQ-cvrsk0tGxuogtypcdU6iRdoicrisT12uMVch_aPqqYdS0GbdzYlqZk4k4cT68sC4JHZtXMLkxb1-N44ZFzKJ9yhJwjZTm3DypKkyafXxEh-_T-rNJhXzAqwWnRUyis_l3g',
  glazedDonuts:
    'https://lh3.googleusercontent.com/aida/ALJJyrCJVIXeGrKUBXbGcJ1xMzRik4xt1HebXzkLNwegP5s6l7jxy2kTZPoo7ACsiWbwhBb0IsNqfLGKF3jOD8iPjg3jVufsI70BREaqSfEPF1fyNQFHhkkaaSFcleBAzLJCCW4MAmWkl3uZyOTC48JinpNnUONcrglcbE8opPLE6y7SR05p_TGwHjKpxv9kfa1sQX2R2F61H4GEH82QtEUsDj-mK7J_Ve0xqMPUJo2t7eq9LhI6xEsaoO566F74GXZUtg',
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#BB1024',
    customerId: 'ayesha',
    customerName: 'Ayesha Khan',
    phone: '+92 300 4512890',
    address: 'House 14-B, Street 7, DHA Phase 5, Lahore',
    product: 'Chocolate Birthday Cake',
    size: '2 Pounds',
    flavour: 'Dark Fudge',
    qty: 1,
    schedule: '09 Dec, 6:00 PM',
    deliveryDateIso: '2026-12-09',
    notes: '"Happy Birthday Zara" in gold script, less sweet frosting.',
    paymentMethod: 'JazzCash',
    paymentStatus: 'Paid',
    totalAmount: 3500,
    status: 'Confirmed',
    bookingType: 'Advance Booking',
    timeline: [
      { label: 'Order Captured via WhatsApp', time: '10:14 AM' },
      { label: 'JazzCash Verified', time: '10:20 AM' },
      { label: 'Scheduled for Baking', time: 'Tomorrow 2:00 PM', highlight: true },
    ],
  },
  {
    id: '#BB1023',
    customerId: 'fatima',
    customerName: 'Fatima Ali',
    phone: '+92 321 9845123',
    address: 'Apartment 402, Clifton Block 2, Karachi',
    product: 'Brownie Box (6 pcs)',
    size: 'Box of 6',
    flavour: 'Belgian Fudge',
    qty: 1,
    schedule: '08 Dec, 5:00 PM',
    deliveryDateIso: '2026-12-08',
    notes: 'Extra walnuts on 3 pieces please.',
    paymentMethod: 'Easypaisa',
    paymentStatus: 'Paid',
    totalAmount: 1200,
    status: 'Preparing',
    bookingType: 'Same-Day Batch',
    timeline: [
      { label: 'Order Captured via WhatsApp', time: '09:40 AM' },
      { label: 'Easypaisa Verified', time: '10:15 AM' },
      { label: 'In Oven / Frosting', time: '12:00 PM', highlight: true },
    ],
  },
  {
    id: '#BB1022',
    customerId: 'hira',
    customerName: 'Hira Ahmed',
    phone: '+92 333 6120498',
    address: 'Street 12, Sector F-7/2, Islamabad',
    product: 'Red Velvet Cupcakes',
    size: '12 Cupcakes',
    flavour: 'Cream Cheese Frosting',
    qty: 2,
    schedule: '08 Dec, 4:00 PM',
    deliveryDateIso: '2026-12-08',
    notes: 'Self pickup from bakery kitchen.',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending',
    totalAmount: 1800,
    status: 'Ready for Pickup',
    bookingType: 'Self Pickup',
    timeline: [
      { label: 'Order Captured via WhatsApp', time: 'Yesterday 4:10 PM' },
      { label: 'Frosted & Boxed', time: 'Today 11:30 AM' },
      { label: 'Ready at Kitchen Counter', time: '1:15 PM', highlight: true },
    ],
  },
  {
    id: '#BB1021',
    customerId: 'sara',
    customerName: 'Sara Malik',
    phone: '+92 345 7781234',
    address: '18-C, Model Town Link Road, Lahore',
    product: 'Chocolate Chip Cookies',
    size: 'Box of 12',
    flavour: 'Classic Brown Butter',
    qty: 1,
    schedule: '07 Dec, 3:30 PM',
    deliveryDateIso: '2026-12-07',
    notes: 'Gift ribbon packaging.',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Paid',
    totalAmount: 750,
    status: 'Delivered',
    bookingType: 'Gift Box',
    timeline: [
      { label: 'Order Captured via WhatsApp', time: '06 Dec, 5:00 PM' },
      { label: 'Dispatched with Rider', time: '07 Dec, 2:45 PM' },
      { label: 'Delivered & Collected', time: '07 Dec, 3:30 PM', highlight: true },
    ],
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Chocolate Fudge Cake',
    description: 'Rich Belgian dark chocolate sponge layered with silky chocolate fudge ganache.',
    price: 2500,
    category: 'Cakes',
    badgeLabel: 'Cakes',
    prepTime: '24 hrs',
    availability: 'Available',
    image: ASSETS.chocolateFudgeCake,
    ordersCount: 34,
    cakeSize: '1 lb, 2 lb, 3 lb',
    flavourFrosting: 'Dark Fudge',
    customInstructions: 'Birthday message piping included',
  },
  {
    id: 'prod-2',
    name: 'Red Velvet Cake',
    description: 'Velvety cocoa sponge paired with whipped cream cheese frosting.',
    price: 3000,
    category: 'Cakes',
    badgeLabel: 'Cakes',
    badgeBlush: true,
    prepTime: '24 hrs',
    availability: 'Available',
    image: ASSETS.redVelvetCake,
    ordersCount: 21,
    cakeSize: '2 lb, 3 lb',
    flavourFrosting: 'Cream Cheese Frosting',
    customInstructions: 'Gold topper or piped inscription',
  },
  {
    id: 'prod-3',
    name: 'Vanilla Birthday Cake',
    description: 'Light Madagascar vanilla bean sponge with Swiss meringue buttercream.',
    price: 2200,
    category: 'Cakes',
    badgeLabel: 'Cakes',
    prepTime: '24 hrs',
    availability: 'Available',
    image: ASSETS.vanillaBirthdayCake,
    ordersCount: 18,
    cakeSize: '1 lb, 2 lb',
    flavourFrosting: 'Vanilla Swiss Meringue',
    customInstructions: 'Pastel piping and floral accents',
  },
  {
    id: 'prod-4',
    name: 'Chocolate Cupcakes (6 pcs)',
    description: 'Moist double-chocolate cupcakes topped with whipped Belgian fudge swirls.',
    price: 1200,
    category: 'Cupcakes & Brownies',
    badgeLabel: 'Cupcakes',
    prepTime: '4 hrs',
    availability: 'Available',
    image: ASSETS.chocolateCupcakes,
    ordersCount: 19,
  },
  {
    id: 'prod-5',
    name: 'Fudgy Brownies (Box of 6)',
    description: 'Crinkly-top dark chocolate brownies baked fresh daily with optional walnuts.',
    price: 1200,
    category: 'Cupcakes & Brownies',
    badgeLabel: 'Brownies',
    prepTime: '3 hrs',
    availability: 'Available',
    image: ASSETS.fudgyBrownies,
    ordersCount: 29,
  },
  {
    id: 'prod-6',
    name: 'Chocolate Chip Cookies (Box of 12)',
    description: 'Soft-center brown butter cookies studded with dark and milk chocolate chunks.',
    price: 900,
    category: 'Cookies & Donuts',
    badgeLabel: 'Cookies',
    prepTime: '2 hrs',
    availability: 'Available',
    image: ASSETS.chocolateChipCookies,
    ordersCount: 16,
  },
  {
    id: 'prod-7',
    name: 'Classic Cheesecake',
    description: 'Creamy baked New York style cheesecake on a buttery biscuit crust.',
    price: 2800,
    category: 'Cakes',
    badgeLabel: 'Cheesecake',
    prepTime: '24 hrs',
    availability: 'Made to Order',
    image: ASSETS.classicCheesecake,
    ordersCount: 12,
  },
  {
    id: 'prod-8',
    name: 'Assorted Dessert Box',
    description: 'Curated bakery tasting box with brownies, cupcakes, and mini cookies.',
    price: 1500,
    category: 'Dessert Boxes',
    badgeLabel: 'Dessert Boxes',
    badgeBlush: true,
    prepTime: '6 hrs',
    availability: 'Available',
    image: ASSETS.assortedDessertBox,
    ordersCount: 15,
  },
  {
    id: 'prod-9',
    name: 'Glazed Donuts (6 pcs)',
    description: 'Pillow-soft brioche donuts finished in classic vanilla bean and chocolate glaze.',
    price: 1000,
    category: 'Cookies & Donuts',
    badgeLabel: 'Donuts',
    prepTime: '3 hrs',
    availability: 'Available',
    image: ASSETS.glazedDonuts,
    ordersCount: 14,
  },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'ayesha',
    name: 'Ayesha Khan',
    phone: '+92 300 4512890',
    avatar: ASSETS.avatarAyesha,
    tag: 'VIP Customer',
    ordersCount: 8,
    totalSpending: 21400,
    lastPurchase: '08 Dec 2026',
    favourites: ['Chocolate Fudge Cake', 'Fudgy Brownies'],
    preferences:
      '2 lb Dark Chocolate Fudge • Gold script birthday piping • Less sweet ganache • Evening delivery (6–8 PM) in DHA Phase 5.',
    notes:
      'Prefers less sweet dark chocolate ganache. Always orders 1 day in advance for family birthdays.',
    previousPurchases: [
      { item: 'Chocolate Fudge Cake', price: 2500 },
      { item: 'Fudgy Brownies (6 pcs)', price: 1200 },
    ],
    orderHistory: [
      { orderId: '#BB1024', item: 'Chocolate Birthday Cake', price: 3500 },
      { orderId: '#BB0998', item: 'Assorted Dessert Box', price: 1500 },
    ],
  },
  {
    id: 'fatima',
    name: 'Fatima Ali',
    phone: '+92 321 9845123',
    avatar: ASSETS.avatarFatima,
    tag: 'Repeat Buyer',
    ordersCount: 5,
    totalSpending: 14200,
    lastPurchase: '08 Dec 2026',
    favourites: ['Fudgy Brownies (Box of 6)', 'Assorted Dessert Box'],
    preferences: 'Fudgy Brownies with extra walnuts • Prefers Easypaisa advance payment.',
    notes: 'Sends Easypaisa screenshot immediately after confirming order.',
    previousPurchases: [
      { item: 'Fudgy Brownies (6 pcs)', price: 1200 },
      { item: 'Chocolate Cupcakes (6 pcs)', price: 1200 },
    ],
    orderHistory: [
      { orderId: '#BB1023', item: 'Brownie Box (6 pcs)', price: 1200 },
      { orderId: '#BB0984', item: 'Classic Cheesecake', price: 2800 },
    ],
  },
  {
    id: 'hira',
    name: 'Hira Ahmed',
    phone: '+92 333 6120498',
    avatar: ASSETS.avatarHira,
    tag: 'Repeat Buyer',
    ordersCount: 4,
    totalSpending: 9600,
    lastPurchase: '08 Dec 2026',
    favourites: ['Red Velvet Cupcakes', 'Red Velvet Cake'],
    preferences: 'Red Velvet Cupcakes with cream cheese frosting • Self-pickup at 4:00 PM.',
    notes: 'Always chooses self-pickup from the bakery kitchen.',
    previousPurchases: [
      { item: 'Red Velvet Cake', price: 3000 },
      { item: 'Glazed Donuts (6 pcs)', price: 1000 },
    ],
    orderHistory: [
      { orderId: '#BB1022', item: 'Red Velvet Cupcakes', price: 1800 },
      { orderId: '#BB0971', item: 'Red Velvet Cake', price: 3000 },
    ],
  },
  {
    id: 'sara',
    name: 'Sara Malik',
    phone: '+92 345 7781234',
    avatar: ASSETS.avatarSarah,
    tag: 'New Customer',
    ordersCount: 1,
    totalSpending: 750,
    lastPurchase: '07 Dec 2026',
    favourites: ['Chocolate Chip Cookies'],
    preferences: 'Chocolate Chip Cookies (Box of 12) • Gift ribbon requested.',
    notes: 'First-time cookie order for a friend gift.',
    previousPurchases: [{ item: 'Chocolate Chip Cookies', price: 750 }],
    orderHistory: [{ orderId: '#BB1021', item: 'Chocolate Chip Cookies', price: 750 }],
  },
];

export const INITIAL_CHATS: ChatThread[] = [
  {
    id: 'ayesha',
    customerId: 'ayesha',
    name: 'Ayesha Khan',
    phone: '+92 300 4512890',
    statusText: '+92 300 4512890 • Online',
    avatar: ASSETS.avatarAyesha,
    lastTime: '11:42 AM',
    unreadCount: 2,
    currentOrderId: '#BB1025',
    currentOrderStatusLabel: 'Pending Confirmation',
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        text: 'Assalam o Alaikum! Birthday cake ki price kya hai?',
        time: '11:38 AM',
      },
      {
        id: 'm2',
        sender: 'bakery',
        isAutoReply: true,
        text: 'Walaikum Assalam! Welcome to The Buttercream Bakery. We offer chocolate, vanilla and red velvet cakes. What size would you like?',
        time: '11:38 AM',
        read: true,
      },
      {
        id: 'm3',
        sender: 'customer',
        text: '2 pound chocolate cake chahiye, birthday ke liye.',
        time: '11:40 AM',
      },
      {
        id: 'm4',
        sender: 'bakery',
        text: 'Sure! Please share your preferred delivery date and any customization details.',
        time: '11:41 AM',
        read: true,
      },
      {
        id: 'm5',
        sender: 'customer',
        text: 'Kal evening tak chahiye, name bhi likhna hai cake par.',
        time: '11:42 AM',
      },
    ],
    extraction: {
      product: 'Chocolate Birthday Cake',
      size: '2 Pounds',
      qty: 1,
      delivery: 'Tomorrow Evening',
      custom: 'Birthday name',
      estimatedTotal: 3500,
    },
  },
  {
    id: 'fatima',
    customerId: 'fatima',
    name: 'Fatima Ali',
    phone: '+92 321 9845123',
    statusText: '+92 321 9845123 • Online',
    avatar: ASSETS.avatarFatima,
    lastTime: '10:15 AM',
    unreadCount: 1,
    currentOrderId: '#BB1023',
    currentOrderStatusLabel: 'Preparing',
    messages: [
      {
        id: 'f1',
        sender: 'customer',
        text: 'Salam Sarah! 2 boxes of Fudgy Brownies chahiye aaj 5 PM ke liye.',
        time: '10:05 AM',
      },
      {
        id: 'f2',
        sender: 'bakery',
        isAutoReply: true,
        text: 'Walaikum Assalam! Fudgy Brownies (Box of 6) is Rs. 1,200 per box. Total for 2 boxes is Rs. 2,400.',
        time: '10:06 AM',
        read: true,
      },
      {
        id: 'f3',
        sender: 'customer',
        text: 'Extra walnuts add kar dein please. Easypaisa screenshot bhej diya hai!',
        time: '10:15 AM',
      },
    ],
    extraction: {
      product: 'Brownie Box (6 pcs)',
      size: 'Box of 6',
      qty: 2,
      delivery: 'Today 5:00 PM',
      custom: 'Extra walnuts',
      estimatedTotal: 2400,
    },
  },
  {
    id: 'hira',
    customerId: 'hira',
    name: 'Hira Ahmed',
    phone: '+92 333 6120498',
    statusText: '+92 333 6120498 • Last seen 10m ago',
    avatar: ASSETS.avatarHira,
    lastTime: 'Yesterday',
    unreadCount: 0,
    currentOrderId: '#BB1022',
    currentOrderStatusLabel: 'Ready for Pickup',
    messages: [
      {
        id: 'h1',
        sender: 'customer',
        text: 'Hi! Red velvet cupcakes 12 pcs chahiye kal 4 PM pickup ke liye.',
        time: 'Yesterday',
      },
      {
        id: 'h2',
        sender: 'bakery',
        text: 'Sure Hira! We have noted your 4:00 PM self-pickup for 12 Red Velvet Cupcakes.',
        time: 'Yesterday',
        read: true,
      },
      {
        id: 'h3',
        sender: 'customer',
        text: 'Red velvet cupcakes 4 PM pickup confirmed, thank you!',
        time: 'Yesterday',
      },
    ],
    extraction: {
      product: 'Red Velvet Cupcakes',
      size: '12 Cupcakes',
      qty: 1,
      delivery: 'Today 4:00 PM',
      custom: 'Self Pickup',
      estimatedTotal: 1800,
    },
  },
];

export const INITIAL_AUTO_REPLIES: AutoReplyRule[] = [
  {
    id: 'welcome',
    title: 'Welcome Message',
    triggerHint: 'First message to new customers',
    enabled: true,
    messages: {
      'Roman Urdu':
        'Assalam o Alaikum! Welcome to The Buttercream Bakery. Freshly baked happiness is just one message away! Aap hamara bakery menu dekh sakte hain.',
      English:
        'Assalam o Alaikum! Welcome to The Buttercream Bakery. Freshly baked happiness is just one message away! Let us know how we can sweeten your day.',
      Urdu:
        'السلام علیکم! دی بٹر کریم بیکری میں خوش آمدید۔ تازہ بیک کیے گئے کیکس اور براؤنیز کے لیے اپنا آرڈر بتائیں۔',
    },
  },
  {
    id: 'cake-price',
    title: 'Cake Price Inquiry',
    triggerHint: 'Triggers on "price", "rate", "cake"',
    enabled: true,
    messages: {
      'Roman Urdu':
        'Thank you for contacting The Buttercream Bakery! Please bataiye aapko kaunsa flavour, size (pounds), design aur delivery date chahiye?',
      English:
        'Thank you for contacting The Buttercream Bakery! Please let us know your preferred cake flavour, size, design and delivery date.',
      Urdu:
        'رابطہ کرنے کا شکریہ! براہ کرم کیک کا فلیور، پاؤنڈ سائز، ڈیزائن اور ڈیلیوری کی تاریخ بتائیں۔',
    },
  },
  {
    id: 'availability',
    title: 'Product Availability',
    triggerHint: 'Triggers on "available", "today"',
    enabled: true,
    messages: {
      'Roman Urdu':
        'Hamari fresh brownies, cookies, aur cupcakes rozana available hain! Custom birthday cakes ke liye 24 hours advance booking zaroori hai.',
      English:
        'Our fresh brownies, cookies, and cupcakes are available daily! Custom cakes require 24 hours advance booking.',
      Urdu:
        'ہماری تازہ براؤنیز، کوکیز اور کپ کیکس روزانہ دستیاب ہیں! کسٹم کیکس کے لیے 24 گھنٹے پہلے بکنگ ضروری ہے۔',
    },
  },
  {
    id: 'menu-sharing',
    title: 'Bakery Menu Sharing',
    triggerHint: 'Triggers on "menu", "list"',
    enabled: true,
    messages: {
      'Roman Urdu':
        'The Buttercream Bakery Menu: Chocolate Fudge Cake (Rs. 2,500), Red Velvet Cake (Rs. 3,000), Brownies Box (Rs. 1,200), Cookies Box (Rs. 900).',
      English:
        'The Buttercream Bakery Menu: Chocolate Fudge Cake (Rs. 2,500), Red Velvet Cake (Rs. 3,000), Brownies Box (Rs. 1,200), Cookies Box (Rs. 900).',
      Urdu:
        'مینیو: چاکلیٹ فج کیک (2,500 روپے)، ریڈ ویلوٹ کیک (3,000 روپے)، براؤنیز باکس (1,200 روپے)۔',
    },
  },
  {
    id: 'delivery',
    title: 'Delivery Information',
    triggerHint: 'Triggers on "delivery", "pickup"',
    enabled: true,
    messages: {
      'Roman Urdu':
        'Hum poore Lahore mein deliver karte hain (Rs. 250 rider fee) aur DHA Phase 5 se self-pickup bhi available hai.',
      English:
        'We deliver across Lahore (Rs. 250 rider fee) and also offer self-pickup from DHA Phase 5.',
      Urdu:
        'ہم پورے لاہور میں ڈیلیوری کرتے ہیں (250 روپے رائیڈر فیس) اور ڈی ایچ اے فیز 5 سے سیلف پک اپ بھی موجود ہے۔',
    },
  },
  {
    id: 'custom-cake',
    title: 'Custom Cake Inquiry',
    triggerHint: 'Collects photo & inscription',
    enabled: true,
    messages: {
      'Roman Urdu':
        'Custom theme cakes ke liye please reference photo, cake weight (pounds), flavour, aur cake par likhne wala message bhej dein.',
      English:
        'For custom theme cakes, please send a reference photo, cake weight (pounds), flavour, and any message for the cake.',
      Urdu:
        'کسٹم تھیم کیک کے لیے براہ کرم ریفرنس تصویر، کیک کا وزن، فلیور اور کیک پر لکھا جانے والا پیغام بھیجیں۔',
    },
  },
  {
    id: 'order-confirmation',
    title: 'Order Confirmation',
    triggerHint: 'Sent when order is confirmed',
    enabled: true,
    messages: {
      'Roman Urdu':
        'Aapka order confirm ho gaya hai! The Buttercream Bakery ko choose karne ka shukriya.',
      English: 'Your order has been confirmed! Thank you for choosing The Buttercream Bakery.',
      Urdu: 'آپ کا آرڈر کنفرم ہو گیا ہے! دی بٹر کریم بیکری کو منتخب کرنے کا شکریہ۔',
    },
  },
  {
    id: 'order-status',
    title: 'Order Status Updates',
    triggerHint: 'Preparing, Ready, Out for Delivery',
    enabled: true,
    messages: {
      'Roman Urdu':
        'Good news! Aapka freshly baked order The Buttercream Bakery se pickup / delivery ke liye ready hai.',
      English:
        'Good news! Your freshly baked order from The Buttercream Bakery is ready for pickup / out for delivery.',
      Urdu:
        'خوشخبری! دی بٹر کریم بیکری سے آپ کا تازہ آرڈر پک اپ / ڈیلیوری کے لیے تیار ہے۔',
    },
  },
  {
    id: 'faqs',
    title: 'Frequently Asked Questions',
    triggerHint: 'Eggless, JazzCash, timing',
    enabled: false,
    messages: {
      'Roman Urdu':
        '100% homemade, eggless options request par available hain. Advance payment JazzCash, Easypaisa, ya Cash on Delivery par accepted hai.',
      English:
        '100% homemade, eggless options available on request. Advance payment accepted via JazzCash, Easypaisa, or Cash on Delivery.',
      Urdu:
        '100% ہوم میڈ، ایگ لیس آپشنز درخواست پر دستیاب ہیں۔ ایڈوانس ادائیگی جیز کیش، ایزی پیسہ یا کیش آن ڈیلیوری پر قبول کی جاتی ہے۔',
    },
  },
];

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'camp-1',
    title: 'Weekend Brownie Deal — 10% OFF',
    status: 'Active',
    targetSummary: 'Target: Repeat Customers (54) • Valid Fri–Sun • 14 orders redeemed',
    previewText:
      'Assalam o Alaikum! Sweeten your weekend with The Buttercream Bakery. Enjoy 10% OFF on our signature Fudgy Brownies Box of 6 this Friday to Sunday. Reply "BROWNIE" to order now!',
    audienceLabel: 'Audience: Repeat Customers (54 recipients)',
    image: ASSETS.fudgyBrownies,
  },
  {
    id: 'camp-2',
    title: 'Birthday Special — Free Cupcakes with Selected Cakes',
    status: 'Active',
    targetSummary: 'Target: Previous Cake Buyers • Valid all December • 9 orders redeemed',
    previewText:
      'Celebrating a birthday this December? Order any 2 lb Chocolate Fudge or Red Velvet Cake and get 2 complimentary Chocolate Cupcakes! Reply "BIRTHDAY" to book your slot.',
    audienceLabel: 'Audience: Previous Cake Buyers (38 recipients)',
    image: ASSETS.chocolateFudgeCake,
  },
  {
    id: 'camp-3',
    title: 'Loyal Customer Offer — Exclusive Discount',
    status: 'Active',
    targetSummary: 'Target: VIP Customers (12) • Rs. 500 off custom orders',
    previewText:
      'Thank you for being a VIP at The Buttercream Bakery! Enjoy Rs. 500 off your next custom cake order this week. Reply "VIP500" to claim.',
    audienceLabel: 'Audience: VIP Customers (12 recipients)',
    image: ASSETS.redVelvetCake,
  },
  {
    id: 'camp-4',
    title: 'Eid Special — 15% OFF',
    status: 'Previous',
    targetSummary: 'Target: All Customers (96) • 24 orders • Rs. 28,400 revenue',
    previewText:
      'Eid Mubarak from The Buttercream Bakery! Pre-book your Eid Assorted Dessert Boxes and Cheesecakes with 15% OFF before Friday.',
    audienceLabel: 'Audience: All Customers (96 recipients)',
    image: ASSETS.assortedDessertBox,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'New WhatsApp inquiry from Ayesha Khan',
    subtitle: '"2 pound chocolate cake chahiye..." • 2m ago',
    targetSection: 'whatsapp-inbox',
    read: false,
  },
  {
    id: 'n2',
    title: 'Order #BB1024 payment via JazzCash',
    subtitle: 'Rs. 3,500 received • 18m ago',
    targetSection: 'orders',
    read: false,
  },
  {
    id: 'n3',
    title: 'Order #BB1022 ready for pickup',
    subtitle: 'Hira Ahmed • Red Velvet Cupcakes',
    targetSection: 'orders',
    read: false,
  },
];

export const INITIAL_SETTINGS: BusinessSettings = {
  businessName: 'The Buttercream Bakery',
  category: 'Home Bakery',
  description:
    'Freshly baked custom birthday cakes, fudgy brownies, cupcakes, and dessert boxes handmade in Lahore.',
  contactNumber: '+92 300 4512890',
  workingHours: '10:00 AM – 9:00 PM (Mon–Sun)',
  address: 'Street 7, DHA Phase 5, Lahore, Pakistan',
  whatsappConnected: true,
  languagePreference: 'Roman Urdu + English',
  paymentMethods: {
    jazzCash: true,
    easypaisa: true,
    cod: true,
  },
  notifications: {
    newOrder: true,
    payment: true,
    customerMessage: true,
  },
  planName: 'Free Plan',
};
