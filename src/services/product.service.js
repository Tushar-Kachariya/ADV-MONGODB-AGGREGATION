import Product from "../models/product.model.js";
export const createProductService = async (data) => {
  return await Product.create(data);
};
export const getProductsService = async () => {
  return await Product.aggregate([
    { $match: {} }
  ]);
};
export const countProductsService = async () => {
  return await Product.aggregate([
    {
      $count: "totalProducts"
    }
  ]);
};
export const priceGT500service = async () => {
  return await Product.aggregate([
    {
      $match: { price: { $gte: 500 } }
    }
  ]);
};
export const priceLT1000service = async () => {
  return await Product.aggregate([
    {
      $match: { price: { $lte: 1000 } }
    }
  ]);
};
export const categorySportsservice = async () => {
  return await Product.aggregate([
    {
      $match: { category: 'Sports' }
    }
  ]);
};
export const ratingGT4service = async () => {
  return await Product.aggregate([
    {
      $match: { rating: { $gte: 4 } }
    }
  ]);
};
export const TotalProductsCountservice = async () => {
  return await Product.aggregate([
    { $match: {} },
    { $count: "total" }
  ]);
};
export const showNameAndpriceservice = async () => {
  return await Product.aggregate([
    { $match: {} },
    {
      $project: {
        _id: 0,
        name: 1,
        price: 1
      }
    }
  ]);
};
export const sortPriceASCservice = async () => {
  return await Product.aggregate([
    { $match: {} },
    {
      $sort: { price: 1 }
    }
  ]);
};
export const sortPriceDESservice = async () => {
  return await Product.aggregate([
    { $match: {} },
    {
      $sort: { price: -1 }
    }
  ]);
};
export const Limit10ProductService = async () => {
  return await Product.aggregate([
    { $match: {} },
    {
      $limit: 10
    }
  ]);
};
export const Skip20ProductService = async () => {
  return await Product.aggregate([
    { $match: {} },
    {
      $skip: 20
    },
    {
      $count: "total products with Skip"
    }
  ]);
};
export const ProductinSuratservice = async () => {
  return await Product.aggregate([
    {
      $match: { city: 'Surat' }
    }
  ]);
};
export const stockisTrueservice = async () => {
  return await Product.aggregate([
    {
      $match: { stock: true }
    }
  ]);
};
export const priceBetween1000To5000service = async () => {
  return await Product.aggregate([
    { $match: { price: { $gte: 1000, $lte: 5000 } } },
    { $sort: { price: 1 } }
  ]);
};
export const BrandNikeservice = async () => {
  return await Product.aggregate([
    {
      $match: { brand: 'Nike' }
    }
  ]);
};
export const AVGpriceservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: null,
        averagePrice: { $avg: "$price" }
      }
    }
  ]);
};
export const MAXpriceservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: null,
        MAXPrice: { $max: "$price" }
      }
    }
  ]);
};
export const MINpriceservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: null,
        MINPrice: { $min: "$price" }
      }
    }
  ]);
};
export const TotalStockQtyservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: null,
        TotalStockQty: { $sum: "$quantity" }
      }
    }
  ]);
};
export const productCountwisecategoryservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 }
      }
    }
  ]);
};

export const productCountwisecityservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: '$city',
        count: { $sum: 1 }
      }
    }
  ]);
};
export const productAVGwisecategoryservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: '$category',
        avgrating: { $avg: '$rating' }
      }
    }
  ]);
};
export const Totalsalesamountbycategoryservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: '$category',
        totalsale: { $sum: { $multiply: ['$price', '$quantity'] } }
      }
    }
  ]);
};

export const Highestpriceproductpercategoryservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: '$category',
        Highestprice: { $max: '$price' }
      }
    }
  ]);
};
export const Lowestpriceproductpercategoryservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: '$category',
        Highestprice: { $min: '$price' }
      }
    }
  ]);
};

export const Top5expensiveproductsService = async () => {
  return await Product.aggregate([
    {
      $sort: { price: -1 }
    },
    {
      $limit: 5
    }
  ]);
};

export const Top5cheapestproductsService = async () => {
  return await Product.aggregate([
    {
      $sort: { price: 1 }
    },
    {
      $limit: 5
    }
  ]);
};

export const Countproductswithstocktrueservice = async () => {
  return await Product.aggregate([
    {
      $match: { stock: true }
    },
    {
      $count: "totalStockTrue"
    }
  ]);
};
export const Countproductswithstockfalseservice = async () => {
  return await Product.aggregate([
    {
      $match: { stock: false }
    },
    {
      $count: "totalStockTrue"
    }
  ]);
};
export const Averagepricebycityservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: '$city',
        Averageprice: { $avg: '$price' }
      }
    }
  ]);
};

export const Totalquantitybycityservice = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: '$city',
        totalqty: { $sum: '$quantity' }
      }
    }
  ]);
};
export const findDuplicateSellersWithProductsService = async () => {
  return await Product.aggregate([
    {
      $group: {
        _id: "$seller",
        count: { $sum: 1 },
        // products: { $push: "$$ROOT" }
      }
    },
    {
      $match: {
        count: { $gt: 1 }
      }
    }
  ]);
};