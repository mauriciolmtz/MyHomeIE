import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class Posts {
  // Mock data representing posts
  data: any = [{
    id: '1',
    userInfo: {
      name: 'Colm Murphy',
      agency: 'Dream Homes',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/3135/3135715.png'
    },
    media: [{
      type: 'image',
      url: "https://img10.naventcdn.com/avisos/18/01/44/92/37/51/360x266/1493305805.jpg?isFirstImage=true"
    }],
    postInfo: [{
      title: 'Beautiful 3 Bedroom House in Dublin',
      description: 'A spacious 3 bedroom house located in the heart of Dublin. Close to amenities and public transport.',
      price: '€350,000',
      location: 'Dublin',
      address: '123 Main St, Dublin, Ireland',
      bedrooms: 3,
      bathrooms: 2,
      area: '120 sqm',
      BERating: 'B2'
    }
    ]
  },
  {
    id: '2',
    userInfo: {
      name: 'Jane Smith',
      agency: 'City Apartments',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/6997/6997662.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/resize/18/01/48/15/36/16/1200x1200/1571472515.jpg?isFirstImage=true'
    }],
    postInfo: [{
      title: 'Modern Apartment in Cork City',
      description: 'A stylish 2 bedroom apartment in Cork City Centre. Perfect for city living with all amenities nearby.',
      price: '€250,000',
      location: 'Cork City',
      address: '456 Elm St, Cork, Ireland',
      bedrooms: 2,
      bathrooms: 1,
      area: '85 sqm',
      BERating: 'A3'
    }]
  },
  {

    id: '3',
    userInfo: {
      name: 'Mike Johnson',
      agency: 'Countryside Realty',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/2202/2202112.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/resize/18/01/46/50/49/39/1200x1200/1533637973.jpg?isFirstImage=true'
    }],
    postInfo: [{
      title: 'Cozy Cottage in Galway',
      description: 'A charming 2 bedroom cottage located in a peaceful area of Galway. Ideal for a quiet lifestyle.',
      price: '€200,000',
      location: 'Galway',
      address: '789 Pine St, Galway, Ireland',
      bedrooms: 2,
      bathrooms: 1,
      area: '90 sqm',
      BERating: 'C1'
    }]
  },
  {
    id: '4',
    userInfo: {
      name: 'Emily Davis',
      agency: 'Luxury Estates',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/4140/4140047.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/18/01/47/71/11/59/360x266/1562615012.jpg?isFirstImage=true'
    }],
    postInfo: [{
      title: 'Luxury Villa in Killarney',
      description: 'A stunning 5 bedroom villa with a private pool and garden. Perfect for luxury living.',
      price: '€1,200,000',
      location: 'Killarney',
      address: '321 Lakeview Dr, Killarney, Ireland',
      bedrooms: 5,
      bathrooms: 4,
      area: '350 sqm',
      BERating: 'A1'
    }]
  },
  {
    id: '5',
    userInfo: {
      name: 'David Wilson',
      agency: 'Family Homes',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/1999/1999625.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/18/00/90/91/30/70/360x266/1393821298.jpg?isFirstImage=true'
    }],
    postInfo: [{
      title: 'Charming Bungalow in Limerick',
      description: 'A cozy 3 bedroom bungalow with a beautiful garden. Great for families.',
      price: '€300,000',
      location: 'Limerick',
      address: '654 Oak St, Limerick, Ireland',
      bedrooms: 3,
      bathrooms: 2,
      area: '110 sqm',
      BERating: 'B1'
    }]
  },
  {
    id: '6',
    userInfo: {
      name: 'Sarah Brown',
      agency: 'Urban Lofts',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/6997/6997668.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/18/01/45/24/89/99/360x266/1571660939.jpg?isFirstImage=true',
    }],
    postInfo: [{
      title: 'Spacious Loft in Belfast',
      description: 'A modern loft apartment in the city center of Belfast. Ideal for young professionals.',
      price: '€400,000',
      location: 'Belfast',
      address: '123 Main St, Belfast, Ireland',
      bedrooms: 2,
      bathrooms: 1,
      area: '100 sqm',
      BERating: 'B2'
    }]
  },
  {
    id: '7',
    userInfo: {
      name: 'Chris Green',
      agency: 'Studio Rentals',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/4140/4140037.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/18/01/46/40/53/90/360x266/1531185520.jpg?isFirstImage=true'
    }],
    postInfo: [{
      title: 'Modern Studio in Limerick',
      description: 'A compact and modern studio apartment in Limerick city center. Great for singles or students.',
      price: '€150,000',
      location: 'Limerick',
      address: '456 Elm St, Limerick, Ireland',
      bedrooms: 1,
      bathrooms: 1,
      area: '45 sqm',
      BERating: 'C2'
    }]

  },
  {
    id: '8',
    userInfo: {
      name: 'Laura White',
      agency: 'Urban Lofts',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/417/417776.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/18/01/44/80/27/78/360x266/1490913954.jpg?isFirstImage=true'
    }],
    postInfo: [{
      title: 'Spacious Loft in Belfast',
      description: 'A modern loft apartment in the city center of Belfast. Ideal for young professionals.',
      price: '€400,000',
      location: 'Belfast',
      address: '123 Main St, Belfast, Ireland',
      bedrooms: 2,
      bathrooms: 1,
      area: '100 sqm',
      BERating: 'B2'
    }]
  },
  {
    id: '9',
    userInfo: {
      name: 'Tom Harris',
      agency: 'City Apartments',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/560/560277.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/18/00/91/24/81/78/360x266/1117806028.jpg?isFirstImage=true'
    }],
    postInfo: [{
      title: 'Modern Apartment in Cobe City',
      description: 'A stylish 2 bedroom apartment in Cork City Centre. Perfect for city living with all amenities nearby.',
      price: '€250,000',
      location: 'Cork City',
      address: '789 Pine St, Cork City, Ireland',
      bedrooms: 2,
      bathrooms: 2,
      area: '85 sqm',
      BERating: 'B3'
    }]
  },
  {    id: '10',
    userInfo: {
      name: 'Anna Martin',
      agency: 'Dream Homes',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/11498/11498793.png'
    },
    media: [{
      type: 'image',
      url: 'https://img10.naventcdn.com/avisos/18/01/44/80/27/52/360x266/1490913310.jpg?isFirstImage=true'
    }],
    postInfo: [{
      title: 'Modern Apartment in Cork City',
      description: 'A stylish 2 bedroom apartment in Cork City Centre. Perfect for city living with all amenities nearby.',
      price: '€250,000',
      location: 'Cork City',
      address: '789 Pine St, Cork City, Ireland',
      bedrooms: 2,
      bathrooms: 2,
      area: '85 sqm',
      BERating: 'B3'
    }]
  }
  ];

  getallPosts() {// Returns all posts
    return this.data;
  }

  getPostById(id: string) {// Returns a post by its ID
    return this.data.find((post: any) => post.id == id);
  }
}

