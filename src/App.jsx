import { useState, useEffect } from 'react';
import './App.css';

// Sample car data - Kenyan market realistic prices in KES
const sampleCars = [
  {
    id: 1,
    make: 'Toyota',
    model: 'Noah',
    year: 2020,
    price: 2850000,
    mileage: 45000,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    color: 'White',
    engine: '1800cc',
    description: 'Top of the line X grade, mint condition, bank cleared. Lady driven.',
    location: 'Nairobi',
    features: ['Reverse Camera', 'Leather Seats', 'Sunroof', 'Bluetooth'],
    sellerPhone: '+254712345678',
    images: [
      'https://vinsautogroup.com.sg/wp-content/uploads/2018/08/20190226-VinsAuto-Cars-Noah-0009_WEB-1.jpg',
      'https://vinsautogroup.com.sg/wp-content/uploads/2019/08/20190226-VinsAuto-Cars-Noah-0127_WEB-min-1.jpg',
      'https://vinsautogroup.com.sg/wp-content/uploads/2019/08/noah-insude-min.jpg',
      'https://venturecars.com.sg/wp-content/uploads/1716957154IXDHSB.jpg',
      'https://vinsautogroup.com.sg/wp-content/uploads/2018/08/20190226-VinsAuto-Cars-Noah-0089_WEB.jpg'
    ]
  },
  {
    id: 2,
    make: 'Toyota',
    model: 'Wish',
    year: 2017,
    price: 2450000,
    mileage: 52000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    color: 'Silver',
    engine: '1800cc',
    description: 'Well maintained, accident free. Original paint.',
    location: 'Mombasa',
    features: ['Navigation', ' Alloy Wheels', 'AC', 'Power Steering'],
    images: [
      'https://media.publit.io/file/w_800,q_85/aVaWptak.webp',
      'https://media.publit.io/file/w_800,q_85/5zau8e7J.webp',
      'https://media.publit.io/file/w_800,q_85/9iDxb9Rt.webp',
      'https://media.publit.io/file/w_800,q_85/fuoPHLVZ.webp',
      'https://media.publit.io/file/w_800,q_85/o6he2Akm.webp'
    ]
  },
  {
    id: 3,
    make: 'Nissan',
    model: 'X-Trail',
    year: 2021,
    price: 3200000,
    mileage: 35000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    color: 'Black',
    engine: '2000cc',
    description: '4WD, leather seats, panoramic roof. Premium selection.',
    location: 'Nairobi',
    features: ['4WD', 'Leather Seats', 'Panoramic Roof', '360 Camera'],
    images: [
      'https://platform.cstatic-images.com/xxlarge/in/v2/65884cf8-f185-5c1f-859c-1845e23f0862/61c96bdb-dd12-4c6c-9db7-d86031db39cc/WgXt6AGOEJXPLE9ytGe8PHtumoc.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/65884cf8-f185-5c1f-859c-1845e23f0862/61c96bdb-dd12-4c6c-9db7-d86031db39cc/d9mj5sACjBroDRbfeHYaCALj_Ag.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/65884cf8-f185-5c1f-859c-1845e23f0862/61c96bdb-dd12-4c6c-9db7-d86031db39cc/uGw_TM3HHlPEEkdkDhaoU5XodQI.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/65884cf8-f185-5c1f-859c-1845e23f0862/61c96bdb-dd12-4c6c-9db7-d86031db39cc/du_0dYBpjzfDI6dO3nawaPcdWmo.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/65884cf8-f185-5c1f-859c-1845e23f0862/61c96bdb-dd12-4c6c-9db7-d86031db39cc/5AvirbSKpBq9kfdU8ZDrN2DydOI.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/65884cf8-f185-5c1f-859c-1845e23f0862/61c96bdb-dd12-4c6c-9db7-d86031db39cc/8UhbzyWHrrMVugMYdgkmehomDQo.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/65884cf8-f185-5c1f-859c-1845e23f0862/61c96bdb-dd12-4c6c-9db7-d86031db39cc/nZNhh8tiZ0UDZlcQKHf0KJ36Tes.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/65884cf8-f185-5c1f-859c-1845e23f0862/61c96bdb-dd12-4c6c-9db7-d86031db39cc/UOD2z9G7KCmzHn1BcrbbmLIfF68.jpg'
    ]
  },
  {
    id: 4,
    make: 'Toyota',
    model: 'Corolla Fielder',
    year: 2018,
    price: 1650000,
    mileage: 68000,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    color: 'Pearl White',
    engine: '1500cc',
    description: 'Economical hybrid, low fuel consumption. Excellent condition.',
    location: 'Kisumu',
    features: ['Hybrid', 'Eco Mode', 'Keyless Entry', 'Backup Camera'],
    images: [
      'https://platform.cstatic-images.com/xxlarge/in/v2/33ffaf55-07f9-4833-a446-253c2e15dea8/989690d8-5471-44f1-b342-1025f6fc8ee3/qMajqYvnhYK_yF9RoI8JLTMeb1A.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/33ffaf55-07f9-4833-a446-253c2e15dea8/989690d8-5471-44f1-b342-1025f6fc8ee3/0YD2pfS4DuIaO0i_mEFMQkGNvhg.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/33ffaf55-07f9-4833-a446-253c2e15dea8/989690d8-5471-44f1-b342-1025f6fc8ee3/JiqBGDg_7O7nN8R-5QrjLtwKrCg.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/33ffaf55-07f9-4833-a446-253c2e15dea8/989690d8-5471-44f1-b342-1025f6fc8ee3/e_B1_eM47yxp3nDknA082rA_nSU.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/33ffaf55-07f9-4833-a446-253c2e15dea8/989690d8-5471-44f1-b342-1025f6fc8ee3/Kmv3nQoDkTNkbBgrS79YS20LXEE.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/33ffaf55-07f9-4833-a446-253c2e15dea8/989690d8-5471-44f1-b342-1025f6fc8ee3/1LSifYs4x2_CDdhRA0te8dawEmU.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/33ffaf55-07f9-4833-a446-253c2e15dea8/989690d8-5471-44f1-b342-1025f6fc8ee3/q1cULo4Yj8e7r4IP7S7Q0xhgnSQ.jpg'
    ]
  },
  {
    id: 5,
    make: 'Subaru',
    model: 'Forester',
    year: 2020,
    price: 2750000,
    mileage: 42000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    color: 'Blue',
    engine: '2000cc',
    description: 'Full-time 4WD, eye-sight technology. Family SUV.',
    location: 'Nairobi',
    features: ['Eye Sight', '4WD', 'Leather Seats', 'Harman Kardon Sound'],
    images: [
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/jMEu3OKSKUEXIJZ2OPrw7OK1_Zg.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/Wdua89MX0epydbhYCkmcTmG92Kk.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/EtTjUyvNNPUTYmXNkMFPOTQ_DE4.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/uBR5wriJIX5HHPgSZnIcpsTJYD8.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/UJWJIXx7xmhJ-yxfwxnI5DuhggA.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/TTBPm391mLlz4ZZez9ZNp4Ax21o.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/6AGrCYBOooI2oNJBPPQl_UNYvBk.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/6NmlaRObmnJhjy-DoCUWXM1pQ3g.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/E9dJeXyvO91H6dSFfDSy5raoUnY.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/f6adb6c9-20cb-5df1-9617-c5d84f496d08/a1129cf1-0c2e-4779-9216-b85d01db07ee/wCFuURAGwqQap1Q14Ra66SABFsk.jpg'
    ]
  },
  {
    id: 6,
    make: 'Mazda',
    model: 'CX-5',
    year: 2023,
    price: 2650000,
    mileage: 48000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    color: 'Red',
    engine: '2000cc',
    description: 'Soul Red Crystal, i-ACTIV AWD. Sporty and reliable.',
    location: 'Nairobi',
    features: ['AWD', 'Bose Sound', 'Heated Seats', 'HUD'],
    images: [
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/ltUIjUhWsHEB8BA009rzESzkeeA.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/HHzsFpUCfLfrYSJvHF3gCidwiBo.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/KZs31BQBmEMi5owuzpQkEUhkH1I.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/GGdg-8w1tMiiFqpylB1S6dxA2_A.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/w0NiegG1WsmIlLck-Wvgm0HSsZc.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/e2RQ802-VACQAi39FbBxnE0mEjY.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/VlaKHNVZqZBUPJ5qwigx5PQcs1w.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/WT5oBUTAXXMRlEXbP-ltqHf8tbQ.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/2809c436-ea5f-5c9e-b141-b4413d08f999/99e9219e-2b41-46c0-9284-f9a1ba20c8e3/-V0BG4h3L53zKVpjevDXkfGVkEU.jpg'
    ]
  },
  {
    id: 7,
    make: 'Toyota',
    model: 'Harrier',
    year: 2021,
    price: 3850000,
    mileage: 28000,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    color: 'White',
    engine: '2500cc',
    description: 'Premium SUV, leather interior, JBL sound system.',
    location: 'Nairobi',
    features: ['JBL Sound', 'Leather', '360 Camera', 'Power Boot'],
    images: [
      'https://topcar.co.ke/wp-content/uploads/2024/09/Screenshot-2024-09-26-081857.png',
      'https://topcar.co.ke/wp-content/uploads/2024/09/Screenshot-2024-09-26-082219.png',
      'https://topcar.co.ke/wp-content/uploads/2024/09/Screenshot-2024-09-26-082356.png',
      'https://topcar.co.ke/wp-content/uploads/2024/09/Screenshot-2024-09-26-082316.png',
      'https://topcar.co.ke/wp-content/uploads/2024/09/Screenshot-2024-09-26-082248.png',
      'https://topcar.co.ke/wp-content/uploads/2024/09/Screenshot-2024-09-26-082103.png',
      'https://topcar.co.ke/wp-content/uploads/2024/09/Screenshot-2024-09-26-082121.png'
    ]
  },
  {
    id: 8,
    make: 'Honda',
    model: 'Vezel',
    year: 2019,
    price: 1950000,
    mileage: 55000,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    color: 'White',
    engine: '1500cc',
    description: 'Compact SUV, hybrid efficiency. Great for city driving.',
    location: 'Nairobi',
    features: ['Hybrid', 'Honda Sensing', 'Wireless Charging', 'Roof Rails'],
    images: [
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/xbE1owiRuQq1Rhvj8QfMpJ-xD88.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/joGhRkxE2fcBgsJ7FeC_dFOpLt8.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/gB--xZ2GYuGtQz4424V-xQhm84M.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/MJOkO7lKW6jz99uAkjyO1xMncp8.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/A9WqYMakaZe5-Z9aHReHJksOFFI.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/T-57oIhT4vsaIu6OCtEnfL8EXIw.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/dbjL_hYpCtctwsWTJL5iRPPZyp4.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/vWOJBMBOReCh337ZuGh5UtgC7Og.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/191a8df9-527f-512c-828d-dee86ad44e9c/25e50282-a8b5-4562-a6d8-28b279c7412d/_nt6kgfEypkpc983OttKnQ93wG0.jpg'
    ]
  },
  {
    id: 9,
    make: 'Mitsubishi',
    model: 'Outlander PHEV',
    year: 2020,
    price: 2950000,
    mileage: 38000,
    transmission: 'Automatic',
    fuelType: 'Plug-in Hybrid',
    color: 'White',
    engine: '2000cc',
    description: 'Plug-in hybrid, can run on electric only. Very economical.',
    location: 'Mombasa',
    features: ['PHEV', '4WD', 'Solar Roof', 'Quick Charge'],
    images: [
      'https://11.ajes.com/imgs/30AHuDrVXjRQirm6thiUX1E4u9WO7BOkkWCw2aoyXEJc5K',
      'https://8.ajes.com/imgs/30AHuDrVXjRQirm6thiUX1E4u9WO7BOkkWCxBtCQ5SBl9k',
      'https://8.ajes.com/imgs/30AHuDrVXjRQirm6thiUX1E4u9WO7BOkkWCwOk1HwgFgBx',
      'https://8.ajes.com/imgs/30AHuDrVXjRQirm6thiUX1E4u9WO7BOkkWCD0yVNZa0QPR',
      'https://8.ajes.com/imgs/30AHuDrVXjRQirm6thiUX1E4u9WO7BOkkWCDWIxWxM6VmE',
      'https://8.ajes.com/imgs/30AHuDrVXjRQirm6thiUX1E4u9WO7BOkkWCEJSa67o2ZTr',
      'https://8.ajes.com/imgs/dyJ3uWjaFCc74kwIMUY5LNBKJAwGSH3Y9F36esfw7P&w=320'
    ]
  },
  {
    id: 10,
    make: 'Toyota',
    model: 'Prado TX',
    year: 2022,
    price: 5500000,
    mileage: 15000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    color: 'Black',
    engine: '2700cc',
    description: 'Full options, KD engine, genuine 4WD. Excellent off-road capability.',
    location: 'Nairobi',
    features: ['KD Engine', '4WD', 'Locking Differental', 'Multi Terrain Select'],
    images: [
      'https://e-c.storage.googleapis.com/res/f2f3fbd0-a250-4d7d-9ee2-a02f8874fa50/original',
      'https://e-c.storage.googleapis.com/res/820e875f-1e55-4bb8-b8df-dc1bbf250701/original',
      'https://e-c.storage.googleapis.com/res/6dc9a696-1bd4-4a04-acf8-8a2f42099a71/original',
      'https://e-c.storage.googleapis.com/res/f5c43317-caeb-496b-a1c8-209d23b455b5/original',
      'https://e-c.storage.googleapis.com/res/58f5250b-cbda-470e-a133-8fc5aaa6681b/original',
      'https://e-c.storage.googleapis.com/res/6ad2443b-0823-4a09-a44b-5bc7493439f2/original',
      'https://e-c.storage.googleapis.com/res/0a7d5fcd-c137-43a7-804b-a2dc2d49fadd/original',
      'https://e-c.storage.googleapis.com/res/0db9509f-2adf-4b74-aa6e-fc4a70b8bf88/original',
      'https://e-c.storage.googleapis.com/res/6de8fc15-aa3c-4176-a75a-c91fef90caaa/original',
      'https://e-c.storage.googleapis.com/res/93398d32-401a-48a1-a34b-61f80a3a7e53/original'
    ]
  },
  {
    id: 11,
    make: 'Nissan',
    model: 'Sentra',
    year: 2017,
    price: 980000,
    mileage: 78000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    color: 'Gun Metal',
    engine: '1600cc',
    description: 'Affordable reliable sedan. Good on fuel. Trade in welcome.',
    location: 'Nakuru',
    features: ['ABS', 'Airbags', 'AC', 'Power Windows'],
    images: [
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/k9BRUTNAEv7KHOVD78rBg6rN0Lc.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/MiFon4FUnXPmTu8-VKVhDL0vhJ0.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/iqcdlTi63qyfdNZfaOqEeC46UFY.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/uQFM0B_1qVze0bBl_xE63yljw2o.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/XcTdenhRGOJbpUukKv5VYilSEJY.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/JNyEFeZpnrtwFIfx2W62YO_iKLg.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/DoHLZfsYy1MdW0uck5RaIo7JqVw.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/XdwiuRFZ1IQLIIlDBU8OTa1xw-g.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/-G06vDX6ZIW0MtJ5nXjhfvjVCeY.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/WKJfY2hR93NQRAr6fIJ_Wdr1Hqw.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/j3Rvrpv-MX76_ULtlWRlJSpv988.jpg',
      'https://platform.cstatic-images.com/xxlarge/in/v2/621a11ec-c232-56ec-a302-028c74d86acf/44056dae-65ae-4bbc-b579-a17c79b64180/WalmJVQjdrwq2cr3y0VurWYTL3I.jpg'
    ]
  },
  {
    id: 12,
    make: 'Toyota',
    model: 'Aqua',
    year: 2016,
    price: 850000,
    mileage: 82000,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    color: 'Green',
    engine: '1500cc',
    description: 'Super economical, 25km/l. Best city car. Recently serviced.',
    location: 'Nairobi',
    features: ['Hybrid', 'Eco Mode', 'Backup Camera', 'Keyless'],
    images: [
      'https://8.ajes.com/imgs/30IHBRpGEgOntPT0bt01ALkFK8BPNPsVcXz9S0oGkuKt6U',
      'https://8.ajes.com/imgs/30IHBRpGEgOntPT0bt01ALkFK8BPNPsVcXz0Fj1OT7GxCH',
      'https://8.ajes.com/imgs/30IHBRpGEgOntPT0bt01ALkFK8BPNPsVcXzassCXrICC0u',
      'https://8.ajes.com/imgs/30IHBRpGEgOntPT0bt01ALkFK8BPNPsVcXzfdojMNof4ke',
      'https://8.ajes.com/imgs/30IHBRpGEgOntPT0bt01ALkFK8BPNPsVcXzg1xVVm1b8R2',
      'https://8.ajes.com/imgs/30IHBRpGEgOntPT0bt01ALkFK8BPNPsVcXzgNHy4UC8cnO',
      'https://8.ajes.com/imgs/30IHBRpGEgOntPT0bt01ALkFK8BPNPsVcXzhARacte4gUB',
      'https://8.ajes.com/imgs/dyJ3uWjaFCc74kwIMUY5LNBKJAwGSHcS6BiP5KqQTs&w=320'
    ]
  }
];

// Format price to KES
const formatPrice = (price) => {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0
  }).format(price);
};

// API Functions (Simulating Backend)
const api = {
  submitInquiry: async (inquiryData) => {
    // Simulate API call
    console.log('Submitting inquiry:', inquiryData);
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, message: 'Inquiry sent successfully!' };
  },
  submitCarListing: async (carData) => {
    // Simulate API call
    console.log('Submitting car listing:', carData);
    await new Promise(resolve => setTimeout(resolve, 1500));
    return { success: true, message: 'Car listing submitted successfully!' };
  }
};

// Toast Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast ${type}`}>
      <div className="toast-content">
        {type === 'success' ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        )}
        <span>{message}</span>
      </div>
      <button onClick={onClose}>×</button>
    </div>
  );
};

// Header Component
const Header = ({ activeSection, setActiveSection }) => (
  <header className="header">
    <div className="header-content">
      <div className="logo" onClick={() => setActiveSection('home')}>
        <span className="logo-text">AutoKenya</span>
      </div>
      <nav className="nav">
        <button 
          className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
          onClick={() => setActiveSection('home')}
        >
          Home
        </button>
        <button 
          className={`nav-link ${activeSection === 'cars' ? 'active' : ''}`}
          onClick={() => setActiveSection('cars')}
        >
          Browse Cars
        </button>
        <button 
          className={`nav-link ${activeSection === 'sell' ? 'active' : ''}`}
          onClick={() => setActiveSection('sell')}
        >
          Sell Your Car
        </button>
        <button 
          className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
          onClick={() => setActiveSection('contact')}
        >
          Contact
        </button>
      </nav>
      <div className="header-cta">
        <button className="btn btn-primary">Call Support</button>
      </div>
    </div>
  </header>
);

// Hero Section
const Hero = ({ setActiveSection }) => (
  <section className="hero">
    <div className="hero-bg">
      <div className="hero-shapes">
        <div className="hero-shape shape-1"></div>
        <div className="hero-shape shape-2"></div>
        <div className="hero-shape shape-3"></div>
      </div>
      <div className="hero-gradient"></div>
      <div className="hero-grid"></div>
    </div>
    <div className="hero-container">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Kenya's #1 Car Marketplace
        </div>
        <h1 className="hero-title">
          Find Your <span className="highlight">Perfect Ride</span> in Kenya
        </h1>
        <p className="hero-subtitle">
          Discover quality pre-owned vehicles from trusted sellers. Transparent pricing, verified listings, and seamless transactions across Kenya.
        </p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">2,500+</span>
            <span className="stat-label">Cars Listed</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">1,200+</span>
            <span className="stat-label">Happy Clients</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">15+</span>
            <span className="stat-label">Cities</span>
          </div>
        </div>
        <div className="hero-actions">
          <button className="btn btn-primary btn-large" onClick={() => setActiveSection('cars')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            Browse Cars
          </button>
          <button className="btn btn-outline btn-large" onClick={() => setActiveSection('sell')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            Sell Your Car
          </button>
        </div>
        <div className="hero-trust">
          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>Verified Sellers</span>
          </div>
          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            <span>Secure Payments</span>
          </div>
          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span>Free Title Transfer</span>
          </div>
        </div>
      </div>
      <div className="hero-decoration">
        <div className="hero-car-image">
          <img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=500&fit=crop" alt="Featured Car" />
          <div className="car-overlay"></div>
        </div>
        <div className="floating-card card-1">
          <div className="card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
          </div>
          <div className="card-text">
            <span className="card-value">500+</span>
            <span className="card-label">New Listings</span>
          </div>
        </div>
        <div className="floating-card card-2">
          <div className="card-icon success">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <div className="card-text">
            <span className="card-value">98%</span>
            <span className="card-label">Satisfaction</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Search and Filter Component
const SearchFilter = ({ filters, setFilters, onSearch }) => {
  const makes = ['All', 'Toyota', 'Nissan', 'Honda', 'Mazda', 'Subaru', 'Mitsubishi'];
  const transmissions = ['All', 'Automatic', 'Manual'];
  const fuelTypes = ['All', 'Petrol', 'Diesel', 'Hybrid', 'Plug-in Hybrid'];
  const priceRanges = [
    { label: 'Any Price', min: 0, max: Infinity },
    { label: 'Under KES 1M', min: 0, max: 1000000 },
    { label: 'KES 1M - 2M', min: 1000000, max: 2000000 },
    { label: 'KES 2M - 3M', min: 2000000, max: 3000000 },
    { label: 'KES 3M - 5M', min: 3000000, max: 5000000 },
    { label: 'Over KES 5M', min: 5000000, max: Infinity }
  ];

  return (
    <section className="search-filter">
      <div className="search-container">
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search by make, model or keyword..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="search-input"
          />
        </div>
        <div className="filters">
          <div className="filter-group">
            <label>Make</label>
            <select
              value={filters.make}
              onChange={(e) => setFilters({ ...filters, make: e.target.value })}
            >
              {makes.map(make => (
                <option key={make} value={make}>{make}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Transmission</label>
            <select
              value={filters.transmission}
              onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}
            >
              {transmissions.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Fuel Type</label>
            <select
              value={filters.fuelType}
              onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
            >
              {fuelTypes.map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Price Range</label>
            <select
              value={filters.priceRange}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
            >
              {priceRanges.map((range, idx) => (
                <option key={idx} value={idx}>{range.label}</option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary" onClick={onSearch}>
            Search
          </button>
        </div>
      </div>
    </section>
  );
};

// Car Card Component
const CarCard = ({ car, onViewDetails }) => (
  <div className="car-card">
    <div className="car-image">
      <img src={car.images[0]} alt={`${car.make} ${car.model}`} />
      <span className="car-badge">{car.year}</span>
      <span className="car-location"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> {car.location}</span>
    </div>
    <div className="car-info">
      <div className="car-header">
        <h3>{car.make} {car.model}</h3>
        <span className="car-price">{formatPrice(car.price)}</span>
      </div>
      <div className="car-specs">
        <span className="spec"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> {car.mileage.toLocaleString()} km</span>
        <span className="spec"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> {car.transmission}</span>
        <span className="spec"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 22h12"/><path d="M5 22V8l4-4 4 4v14"/><circle cx="18" cy="5" r="3"/></svg> {car.fuelType}</span>
      </div>
      <p className="car-description">{car.description.substring(0, 80)}...</p>
      <div className="car-features">
        {car.features.slice(0, 3).map((feature, idx) => (
          <span key={idx} className="feature-tag">{feature}</span>
        ))}
      </div>
      <button className="btn btn-outline btn-full" onClick={() => onViewDetails(car)}>
        View Details
      </button>
    </div>
  </div>
);

// Car Details Modal
const CarDetailsModal = ({ car, onClose, showToast }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [inquiryData, setInquiryData] = useState({ name: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  if (!car) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  const handleCall = () => {
    window.location.href = `tel:${car.sellerPhone}`;
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await api.submitInquiry({ ...inquiryData, carId: car.id });
      if (response.success) {
        showToast(response.message);
        onClose(); // Close the details modal after successful inquiry
      }
    } catch (error) {
      showToast('Failed to send inquiry. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay full-page" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width: '24px', height: '24px'}}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div className="modal-grid">
          <div className="modal-image">
            <div className="carousel">
              <img src={car.images[currentImageIndex]} alt={`${car.make} ${car.model}`} />
              {car.images.length > 1 && (
                <>
                  <button className="carousel-btn prev" onClick={prevImage}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  </button>
                  <button className="carousel-btn next" onClick={nextImage}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </button>
                  <div className="carousel-dots">
                    {car.images.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`dot ${idx === currentImageIndex ? 'active' : ''}`}
                        onClick={() => setCurrentImageIndex(idx)}
                      ></div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="modal-info">
            <div className="modal-header">
              <span className="modal-year">{car.year}</span>
              <h2>{car.make} {car.model}</h2>
              <p className="modal-price">{formatPrice(car.price)}</p>
              <p className="modal-location">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {car.location}, Kenya
              </p>
            </div>
            
            {showInquiryForm ? (
              <div className="inquiry-form-container">
                <div className="form-header">
                  <h4>Send Inquiry</h4>
                  <button className="btn-text" onClick={() => setShowInquiryForm(false)}>Back</button>
                </div>
                <form onSubmit={handleInquirySubmit}>
                  <div className="form-group">
                    <label>Name</label>
                    <input 
                      type="text" 
                      required 
                      value={inquiryData.name}
                      onChange={e => setInquiryData({...inquiryData, name: e.target.value})}
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input 
                      type="tel" 
                      required 
                      value={inquiryData.phone}
                      onChange={e => setInquiryData({...inquiryData, phone: e.target.value})}
                      placeholder="+254..."
                    />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea 
                      required 
                      value={inquiryData.message}
                      onChange={e => setInquiryData({...inquiryData, message: e.target.value})}
                      placeholder="I am interested in this car..."
                      rows="3"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              </div>
            ) : (
              <>
                <div className="modal-specs">
                  <div className="spec-item">
                    <span className="spec-label">Mileage</span>
                    <span className="spec-value">{car.mileage.toLocaleString()} km</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Transmission</span>
                    <span className="spec-value">{car.transmission}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Fuel Type</span>
                    <span className="spec-value">{car.fuelType}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Engine</span>
                    <span className="spec-value">{car.engine}</span>
                  </div>
                </div>
                
                <p className="modal-description">{car.description}</p>
                
                <div className="modal-features">
                  <h4>Premium Features</h4>
                  <div className="features-grid">
                    {car.features.map((feature, idx) => (
                      <span key={idx} className="feature-item">
                        <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="modal-actions">
                  <button className="btn btn-primary btn-large" onClick={handleCall}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{width: '20px', height: '20px'}}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    Call Seller
                  </button>
                  <button className="btn btn-secondary btn-large" onClick={() => setShowInquiryForm(true)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{width: '20px', height: '20px'}}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    Inquiry
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Sell Your Car Form
const SellCarForm = ({ showToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    make: '',
    model: '',
    year: '',
    price: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await api.submitCarListing(formData);
      if (response.success) {
        showToast(response.message);
        setFormData({
          name: '',
          phone: '',
          email: '',
          make: '',
          model: '',
          year: '',
          price: '',
          description: ''
        });
      }
    } catch (error) {
      showToast('Failed to submit listing. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="sell-section">
      <div className="sell-container">
        <div className="sell-header">
          <span className="sell-badge">Simple Process</span>
          <h2>Sell Your Car <span className="highlight">Faster</span></h2>
          <p>Get a competitive valuation and reach thousands of verified buyers across Kenya. It only takes 2 minutes.</p>
        </div>
        
        <div className="sell-grid">
          <div className="sell-info-cards">
            <div className="info-card">
              <div className="info-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
              <div className="info-content">
                <h3>Verified Buyers</h3>
                <p>Connect with serious, pre-screened buyers only.</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></div>
              <div className="info-content">
                <h3>Quick Valuation</h3>
                <p>Get a fair market price within 24 hours.</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></div>
              <div className="info-content">
                <h3>Secure Payment</h3>
                <p>Safe and transparent transaction process.</p>
              </div>
            </div>
          </div>

          <form className="sell-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h4>Contact Information</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+254 7..."
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h4>Vehicle Details</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Make</label>
                  <select
                    required
                    value={formData.make}
                    onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                  >
                    <option value="">Select Make</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Nissan">Nissan</option>
                    <option value="Honda">Honda</option>
                    <option value="Mazda">Mazda</option>
                    <option value="Subaru">Subaru</option>
                    <option value="Mitsubishi">Mitsubishi</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Model</label>
                  <input
                    type="text"
                    required
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    placeholder="e.g. Prado"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Year</label>
                  <input
                    type="number"
                    required
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2020"
                  />
                </div>
                <div className="form-group">
                  <label>Asking Price (KES)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="2,500,000"
                  />
                </div>
              </div>
              <div className="form-group full-width">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Tell us more about the condition, features, etc."
                  rows="4"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-large btn-full" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Get Free Valuation Now'}
              {!isSubmitting && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{width: '20px', height: '20px'}}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => (
  <section className="contact-section">
    <div className="section-header">
      <h2>Contact Us</h2>
      <p>Have questions? We're here to help!</p>
    </div>
    <div className="contact-grid">
      <div className="contact-card">
        <div className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
        <h3>Phone</h3>
        <p>+254 700 000 000</p>
        <p>+254 20 000 0000</p>
      </div>
      <div className="contact-card">
        <div className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
        <h3>Email</h3>
        <p>info@autokenya.co.ke</p>
        <p>sales@autokenya.co.ke</p>
      </div>
      <div className="contact-card">
        <div className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
        <h3>Location</h3>
        <p>Westlands, Nairobi</p>
        <p>Kenya</p>
      </div>
      <div className="contact-card">
        <div className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
        <h3>Hours</h3>
        <p>Mon - Sat: 8am - 6pm</p>
        <p>Sun: 10am - 4pm</p>
      </div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-brand">
        <div className="logo">
          <span className="logo-text">AutoKenya</span>
        </div>
        <p>Kenya's most trusted car marketplace. Buy and sell with confidence. We provide the best platform for connecting buyers and sellers across the country.</p>
      </div>
      <div className="footer-links">
        <h4>Navigation</h4>
        <a href="#home">Home</a>
        <a href="#browse">Browse Cars</a>
        <a href="#sell">Sell Your Car</a>
        <a href="#contact">Contact Us</a>
      </div>
      <div className="footer-links">
        <h4>Resources</h4>
        <a href="#terms">Terms of Service</a>
        <a href="#privacy">Privacy Policy</a>
        <a href="#faq">FAQs</a>
        <a href="#support">Support Center</a>
      </div>
      <div className="footer-contact">
        <h4>Get in Touch</h4>
        <p>Email: info@autokenya.co.ke</p>
        <p>Phone: +254 700 000 000</p>
        <p>Location: Westlands, Nairobi</p>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© 2026 AutoKenya. All rights reserved. Premium Car Marketplace in Kenya.</p>
    </div>
  </footer>
);

// Main App Component
function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCar, setSelectedCar] = useState(null);
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    make: 'All',
    transmission: 'All',
    fuelType: 'All',
    priceRange: 0
  });
  const [filteredCars, setFilteredCars] = useState(sampleCars);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const priceRanges = [
    { label: 'Any Price', min: 0, max: Infinity },
    { label: 'Under KES 1M', min: 0, max: 1000000 },
    { label: 'KES 1M - 2M', min: 1000000, max: 2000000 },
    { label: 'KES 2M - 3M', min: 2000000, max: 3000000 },
    { label: 'KES 3M - 5M', min: 3000000, max: 5000000 },
    { label: 'Over KES 5M', min: 5000000, max: Infinity }
  ];

  const handleSearch = (shouldSwitch = true) => {
    let results = [...sampleCars];
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      results = results.filter(car => 
        car.make.toLowerCase().includes(searchLower) ||
        car.model.toLowerCase().includes(searchLower) ||
        car.description.toLowerCase().includes(searchLower)
      );
    }
    
    if (filters.make !== 'All') {
      results = results.filter(car => car.make === filters.make);
    }
    
    if (filters.transmission !== 'All') {
      results = results.filter(car => car.transmission === filters.transmission);
    }
    
    if (filters.fuelType !== 'All') {
      results = results.filter(car => car.fuelType === filters.fuelType);
    }
    
    const range = priceRanges[filters.priceRange];
    results = results.filter(car => car.price >= range.min && car.price <= range.max);
    
    setFilteredCars(results);
    if (shouldSwitch) setActiveSection('cars');
  };

  useEffect(() => {
    handleSearch(false);
  }, []);

  return (
    <div className="app">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="main-content">
        {activeSection === 'home' && (
          <>
            <Hero setActiveSection={setActiveSection} />
            <SearchFilter 
              filters={filters} 
              setFilters={setFilters} 
              onSearch={handleSearch}
            />
            <section className="cars-section">
              <div className="section-header">
                <h2>Featured Cars</h2>
                <p>Handpicked premium vehicles from across Kenya</p>
              </div>
              <div className="cars-grid">
                {filteredCars.slice(0, 6).map(car => (
                  <CarCard 
                    key={car.id} 
                    car={car} 
                    onViewDetails={setSelectedCar}
                  />
                ))}
              </div>
              <div className="section-cta">
                <button 
                  className="btn btn-outline" 
                  onClick={() => setActiveSection('cars')}
                >
                  View All Cars ({sampleCars.length})
                </button>
              </div>
            </section>
          </>
        )}
        
        {activeSection === 'cars' && (
          <section className="cars-section full">
            <SearchFilter 
              filters={filters} 
              setFilters={setFilters} 
              onSearch={handleSearch}
            />
            <div className="cars-header">
              <h2>Available Cars</h2>
              <p>{filteredCars.length} vehicles found</p>
            </div>
            <div className="cars-grid">
              {filteredCars.length > 0 ? (
                filteredCars.map(car => (
                  <CarCard 
                    key={car.id} 
                    car={car} 
                    onViewDetails={setSelectedCar}
                  />
                ))
              ) : (
                <div className="no-results">
                  <p>No cars match your criteria. Try adjusting your filters.</p>
                </div>
              )}
            </div>
          </section>
        )}
        
        {activeSection === 'sell' && <SellCarForm showToast={showToast} />}
        
        {activeSection === 'contact' && <Contact />}
      </main>
      
      <Footer />
      
      {selectedCar && (
        <CarDetailsModal 
          car={selectedCar} 
          onClose={() => setSelectedCar(null)}
          showToast={showToast}
        />
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}

export default App;
