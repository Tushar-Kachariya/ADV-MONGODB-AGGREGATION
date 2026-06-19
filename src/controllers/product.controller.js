import {
  createProductService,
  getProductsService,
  countProductsService,
  priceGT500service,
  priceLT1000service,
  categorySportsservice,
  ratingGT4service,
  TotalProductsCountservice,
  showNameAndpriceservice,
  sortPriceASCservice,
  sortPriceDESservice,
  Limit10ProductService,
  Skip20ProductService,
  ProductinSuratservice,
  stockisTrueservice,
  priceBetween1000To5000service,
  BrandNikeservice,
  AVGpriceservice,
  MAXpriceservice,
  MINpriceservice,
  TotalStockQtyservice,
  productCountwisecategoryservice,
  productCountwisecityservice,
  productAVGwisecategoryservice,
  Totalsalesamountbycategoryservice,
  Highestpriceproductpercategoryservice,
  Lowestpriceproductpercategoryservice,
  Top5expensiveproductsService,
  Top5cheapestproductsService,
  Countproductswithstocktrueservice,
  Countproductswithstockfalseservice,
  Averagepricebycityservice,
  Totalquantitybycityservice,
  findDuplicateSellersWithProductsService
} from "../services/product.service.js";
export const createProduct = async (req, res) => {
  try {
    const product = await createProductService(req.body);

    res.status(201).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const getProducts = async (req, res) => {
  try {
    const products = await priceGT500service();

    res.status(200).json({
      success: true,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const countProducts = async (req, res) => {
  try {
    const result = await countProductsService();

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const priceGT500 = async (req, res) => {
  try {
    const result = await priceGT500service();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const priceLT1000 = async (req, res) => {
  try {
    const result = await priceLT1000service();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const categorySports = async (req, res) => {
  try {
    const result = await categorySportsservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const ratingGT4 = async (req, res) => {
  try {
    const result = await ratingGT4service();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const TotalProductsCount = async (req, res) => {
  try {
    const result = await TotalProductsCountservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const showNameAndprice = async (req, res) => {
  try {
    const result = await showNameAndpriceservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const sortPriceASC = async (req, res) => {
  try {
    const result = await sortPriceASCservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const sortPriceDES = async (req, res) => {
  try {
    const result = await sortPriceDESservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Limit10Product = async (req, res) => {
  try {
    const result = await Limit10ProductService();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Skip20Product = async (req, res) => {
  try {
    const result = await Skip20ProductService();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const ProductinSurat = async (req, res) => {
  try {
    const result = await ProductinSuratservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const stockisTrue = async (req, res) => {
  try {
    const result = await stockisTrueservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const priceBetween1000To5000 = async (req, res) => {
  try {
    const result = await priceBetween1000To5000service();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const BrandNike = async (req, res) => {
  try {
    const result = await BrandNikeservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const AVGprice = async (req, res) => {
  try {
    const result = await AVGpriceservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const MAXprice = async (req, res) => {
  try {
    const result = await MAXpriceservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const MINprice = async (req, res) => {
  try {
    const result = await MINpriceservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const TotalStockQty = async (req, res) => {
  try {
    const result = await TotalStockQtyservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const productCountwisecategory = async (req, res) => {
  try {
    const result = await productCountwisecategoryservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const productCountwisecity = async (req, res) => {
  try {
    const result = await productCountwisecityservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const productAVGwisecategory = async (req, res) => {
  try {
    const result = await productAVGwisecategoryservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Totalsalesamountbycategory = async (req, res) => {
  try {
    const result = await Totalsalesamountbycategoryservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Highestpriceproductpercategory = async (req, res) => {
  try {
    const result = await Highestpriceproductpercategoryservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Lowestpriceproductpercategory = async (req, res) => {
  try {
    const result = await Lowestpriceproductpercategoryservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Top5expensiveproducts = async (req, res) => {
  try {
    const result = await Top5expensiveproductsService();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Top5cheapestproducts = async (req, res) => {
  try {
    const result = await Top5cheapestproductsService();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Countproductswithstocktrue = async (req, res) => {
  try {
    const result = await Countproductswithstocktrueservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Countproductswithstockfalse = async (req, res) => {
  try {
    const result = await Countproductswithstockfalseservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const Averagepricebycity = async (req, res) => {
  try {
    const result = await Averagepricebycityservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const Totalquantitybycity = async (req, res) => {
  try {
    const result = await Totalquantitybycityservice();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const findDuplicateSellersWithProducts = async (req, res) => {
  try {
    const result = await findDuplicateSellersWithProductsService();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};