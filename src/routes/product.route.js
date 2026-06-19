import express from "express";

import {
  createProduct,
  getProducts,
  countProducts,
  priceGT500,
  priceLT1000,
  categorySports,
  ratingGT4,
  TotalProductsCount,
  showNameAndprice,
  sortPriceASC,
  sortPriceDES,
  Limit10Product,
  Skip20Product,
  ProductinSurat,
  stockisTrue,
  priceBetween1000To5000,
  BrandNike,
  AVGprice,
  MAXprice,
  MINprice,
  TotalStockQty,
  productCountwisecategory,
  productCountwisecity,
  productAVGwisecategory,
  Totalsalesamountbycategory,
  Highestpriceproductpercategory,
  Lowestpriceproductpercategory,
  Top5expensiveproducts,
  Top5cheapestproducts,
  Countproductswithstocktrue,
  Countproductswithstockfalse,
  Averagepricebycity,
  Totalquantitybycity,
  findDuplicateSellersWithProducts
} from "../controllers/product.controller.js";
const router = express.Router();
router.post("/", createProduct);
router.get("/", getProducts);
router.get("/count", countProducts);
router.get('/priceGT500', priceGT500);
router.get('/priceLT1000', priceLT1000);
router.get('/categorySports', categorySports);
router.get('/ratingGT4', ratingGT4);
router.get('/TotalProductsCount', TotalProductsCount);
router.get('/showNameAndprice', showNameAndprice);
router.get('/sortPriceASC', sortPriceASC);
router.get('/sortPriceDES', sortPriceDES);
router.get('/Limit10Product', Limit10Product);
router.get('/Skip20Product', Skip20Product);
router.get('/ProductinSurat', ProductinSurat);
router.get('/stockisTrue', stockisTrue);
router.get('/priceBetween1000To5000', priceBetween1000To5000);
router.get('/BrandNike', BrandNike);
router.get('/AVGprice', AVGprice);
router.get('/MAXprice', MAXprice);
router.get('/MINprice', MINprice);
router.get('/TotalStockQty', TotalStockQty);
router.get('/productCountwisecategory', productCountwisecategory);
router.get('/productCountwisecity', productCountwisecity);
router.get('/productAVGwisecategory', productAVGwisecategory);
router.get('/Totalsalesamountbycategory', Totalsalesamountbycategory);
router.get('/Highestpriceproductpercategory', Highestpriceproductpercategory);
router.get('/Lowestpriceproductpercategory', Lowestpriceproductpercategory);
router.get('/Top5expensiveproducts', Top5expensiveproducts);
router.get('/Top5cheapestproducts', Top5cheapestproducts);
router.get('/Countproductswithstocktrue', Countproductswithstocktrue);
router.get('/Countproductswithstockfalse', Countproductswithstockfalse);
router.get('/Averagepricebycity', Averagepricebycity);
router.get('/Totalquantitybycity', Totalquantitybycity);
router.get('/findDuplicateSellersWithProducts', findDuplicateSellersWithProducts);



export default router;