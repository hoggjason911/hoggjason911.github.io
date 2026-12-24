// Australian Taxation Office small business benchmarks, 2023–24 (page updates of 16 March 2026).
// Every figure is a percentage of yearly sales without GST, copied from the ATO page named in `page`.
// Each size reads: [up to this much in sales, all costs, stock, wages, rent, vehicle]. Ranges are [low, high]; null means the ATO gives none.
// `kind` picks the tips in advice.js, and `words` are extra words people can search for.
const BENCHMARKS = {
  year: "2023–24",
  base: "https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/small-business-benchmarks/in-detail/",
  types: [
    { id: "cafe", name: "Café or coffee shop", like: "cafés", kind: "food", group: "Food and drink", note: "Not coffee carts or vans.", words: "cafe coffee barista espresso brunch", page: "coffee-shops", from: 65000, sizes: [
      [250000, [73, 86], [34, 42], [21, 32], [10, 17], [2, 4]],
      [600000, [81, 90], [35, 41], [21, 32], [8, 14], [1, 2]],
      [Infinity, [86, 93], [33, 38], [27, 35], [6, 10], [1, 1]]] },
    { id: "restaurant", name: "Restaurant", like: "restaurants", kind: "food", group: "Food and drink", words: "dining bistro eatery", page: "restaurants", from: 65000, sizes: [
      [500000, [79, 89], [32, 39], [18, 30], [11, 17], [1, 3]],
      [2000000, [84, 93], [32, 38], [23, 32], [8, 12], [1, 1]],
      [Infinity, [88, 94], [31, 36], [27, 34], [6, 9], [0, 1]]] },
    { id: "takeaway", name: "Takeaway food", like: "takeaway shops", kind: "food", group: "Food and drink", note: "Kebabs, pizza, chicken, and fish and chips have their own entries.", words: "take away burger sandwich sushi fast food", page: "takeaway-food-services", from: 65000, sizes: [
      [200000, [69, 82], [34, 42], [16, 26], [10, 17], [3, 6]],
      [600000, [76, 87], [36, 43], [15, 24], [10, 15], [1, 3]],
      [Infinity, [84, 93], [35, 41], [19, 27], [7, 12], [1, 1]]] },
    { id: "bakeries-and-hot-bread-shops", name: "Bakery or hot bread shop", like: "bakeries", kind: "food", group: "Food and drink", note: "Not specialised cake shops or bread delivery.", words: "baker bread pies", page: "bakeries-and-hot-bread-shops", from: 65000, sizes: [
      [400000, [69, 81], [31, 38], [14, 25], [10, 17], [2, 4]],
      [750000, [75, 86], [34, 39], [15, 28], [8, 12], [1, 2]],
      [Infinity, [82, 90], [29, 36], [25, 34], [5, 8], [1, 1]]] },
    { id: "cake-shops-and-patisseries", name: "Cake shop or patisserie", like: "cake shops", kind: "food", group: "Food and drink", note: "Bakeries and cafés have their own entry.", words: "cakes pastry dessert", page: "cake-shops-and-patisseries", from: 65000, sizes: [
      [300000, [62, 79], [28, 37], [18, 27], [11, 17], [3, 5]],
      [600000, [78, 87], [30, 35], [18, 26], [9, 15], [1, 3]],
      [Infinity, [83, 91], [31, 37], [21, 28], [7, 11], [1, 1]]] },
    { id: "catering-services", name: "Catering", like: "caterers", kind: "food", group: "Food and drink", note: "Not equipment hire or food supply to caterers.", words: "caterer events functions", page: "catering-services", from: 50000, sizes: [
      [200000, [60, 76], [31, 43], [19, 28], [6, 12], [4, 7]],
      [600000, [68, 83], [32, 41], [16, 27], [6, 11], [2, 5]],
      [Infinity, [81, 91], [31, 41], [23, 33], [4, 8], [1, 2]]] },
    { id: "chicken-shops", name: "Chicken shop", like: "chicken shops", kind: "food", group: "Food and drink", words: "charcoal fried chicken takeaway", page: "chicken-shops", from: 60000, sizes: [
      [250000, [76, 87], [38, 46], null, [13, 20], [2, 3]],
      [575000, [81, 89], [41, 49], null, [10, 16], [1, 2]],
      [Infinity, [85, 93], [40, 48], null, [7, 11], [1, 1]]] },
    { id: "fish-and-chips-shops", name: "Fish and chip shop", like: "fish and chip shops", kind: "food", group: "Food and drink", note: "Fresh seafood shops have their own entry.", words: "fish chips takeaway", page: "fish-and-chips-shops", from: 65000, sizes: [
      [250000, [79, 86], [43, 49], null, [12, 17], [2, 3]],
      [500000, [80, 89], [45, 51], null, [9, 13], [1, 2]],
      [Infinity, [81, 90], [44, 50], null, [5, 9], [1, 1]]] },
    { id: "ice-cream-retailing", name: "Ice cream shop", like: "ice cream shops", kind: "food", group: "Food and drink", words: "gelato icecream dessert", page: "ice-cream-retailing", from: 65000, sizes: [
      [275000, [69, 82], [26, 33], null, [10, 18], [5, 9]],
      [475000, [83, 91], [28, 34], null, [12, 15], [2, 3]],
      [Infinity, [80, 89], [27, 35], null, [8, 13], [1, 2]]] },
    { id: "kebab-shops", name: "Kebab shop", like: "kebab shops", kind: "food", group: "Food and drink", words: "souvlaki hsp takeaway", page: "kebab-shops", from: 50000, sizes: [
      [170000, [77, 84], [38, 47], null, [14, 19], [3, 5]],
      [300000, [81, 89], [41, 47], null, [12, 18], [2, 3]],
      [Infinity, [84, 91], [43, 49], null, [8, 14], [1, 2]]] },
    { id: "pizza-shops-takeaway", name: "Pizza takeaway", like: "pizza shops", kind: "food", group: "Food and drink", words: "pizzeria pizza shop", page: "pizza-shops-takeaway", from: 65000, sizes: [
      [150000, [75, 84], [33, 44], null, [7, 15], [3, 5]],
      [600000, [80, 89], [38, 44], null, [7, 12], [2, 3]],
      [Infinity, [87, 94], [34, 41], null, [4, 7], [1, 2]]] },
    { id: "pubs-taverns-and-bars", name: "Pub, tavern or bar", like: "pubs and bars", kind: "food", group: "Food and drink", words: "wine bar publican", page: "pubs-taverns-and-bars", from: 100000, sizes: [
      [750000, [78, 90], [34, 46], [18, 28], [9, 14], [1, 2]],
      [2500000, [86, 93], [33, 41], [23, 32], [6, 10], [0, 1]],
      [Infinity, [87, 94], [31, 42], [20, 27], [6, 9], [0, 0]]] },
    { id: "delicatessen", name: "Deli", like: "delis", kind: "fresh", group: "Food and drink", words: "delicatessen smallgoods cheese", page: "delicatessen", from: 65000, sizes: [
      [250000, [76, 87], [40, 57], null, [9, 18], [3, 4]],
      [500000, [80, 89], [46, 56], null, [9, 14], [1, 2]],
      [Infinity, [86, 93], [52, 63], null, [5, 9], [1, 1]]] },
    { id: "fish-and-seafood-retailing-fresh", name: "Fresh seafood shop", like: "fresh seafood shops", kind: "fresh", group: "Food and drink", note: "Fish and chip shops have their own entry.", words: "fishmonger fish", page: "fish-and-seafood-retailing-fresh", from: 65000, sizes: [
      [500000, [76, 88], [58, 69], null, [6, 10], [3, 5]],
      [1000000, [85, 92], [57, 67], null, [6, 9], [1, 2]],
      [Infinity, [90, 94], [63, 73], null, [4, 7], [1, 1]]] },
    { id: "fruit-and-vegetable-retailing", name: "Fruit and vegetable shop", like: "greengrocers", kind: "fresh", group: "Food and drink", note: "Not growers or wholesalers.", words: "greengrocer grocer produce", page: "fruit-and-vegetable-retailing", from: 65000, sizes: [
      [450000, [78, 88], [58, 71], [11, 18], [6, 11], [3, 5]],
      [1100000, [87, 92], [65, 73], [8, 13], [5, 9], [2, 3]],
      [Infinity, [92, 96], [69, 76], [8, 13], [4, 6], [1, 1]]] },
    { id: "meat-and-poultry-retailing-fresh", name: "Butcher or fresh poultry shop", like: "butchers", kind: "fresh", group: "Food and drink", note: "Not meat processing.", words: "butcher meat chicken", page: "meat-and-poultry-retailing-fresh", from: 65000, sizes: [
      [450000, [81, 90], [56, 66], null, [5, 9], [2, 4]],
      [850000, [85, 91], [60, 68], null, [4, 8], [1, 2]],
      [Infinity, [87, 93], [61, 69], null, [3, 6], [1, 1]]] },
    { id: "bottle-shops-and-liquor-retailing", name: "Bottle shop", like: "bottle shops", kind: "shop", group: "Food and drink", note: "Pubs and bars have their own entry.", words: "liquor store alcohol wine beer bottleshop", page: "bottle-shops-and-liquor-retailing", from: 65000, sizes: [
      [500000, [78, 89], [63, 74], [12, 18], [6, 11], [2, 3]],
      [2000000, [90, 95], [69, 77], [8, 13], [4, 7], [1, 1]],
      [Infinity, [92, 95], [74, 79], [7, 10], [3, 4], [0, 1]]] },
    { id: "confectionery-retailing", name: "Lolly or chocolate shop", like: "confectionery shops", kind: "shop", group: "Food and drink", note: "Not convenience or grocery stores.", words: "confectionery sweets candy", page: "confectionery-retailing", from: 65000, sizes: [
      [250000, [73, 84], [42, 55], null, [11, 15], [3, 5]],
      [Infinity, [81, 90], [43, 53], null, [6, 13], [1, 2]]] },
    { id: "grocery-retailing-and-convenience-stores", name: "Grocery or convenience store", like: "grocery and convenience stores", kind: "shop", group: "Food and drink", note: "Not if you mainly sell liquor, fuel or cooked food.", words: "supermarket milk bar corner shop grocer", page: "grocery-retailing-and-convenience-stores", from: 65000, sizes: [
      [300000, [82, 90], [59, 71], null, [10, 15], [2, 3]],
      [950000, [88, 94], [64, 73], null, [7, 11], [1, 2]],
      [Infinity, [92, 96], [71, 77], null, [3, 6], [0, 1]]] },
    { id: "health-food-retailing", name: "Health food shop", like: "health food shops", kind: "shop", group: "Food and drink", words: "vitamins supplements organic", page: "health-food-retailing", from: 65000, sizes: [
      [400000, [73, 89], [48, 64], null, [7, 13], [2, 4]],
      [600000, [86, 92], [55, 64], null, [6, 10], [1, 2]],
      [Infinity, [87, 94], [57, 65], null, [5, 9], [0, 1]]] },
    { id: "clothing", name: "Clothing shop", like: "clothing shops", kind: "shop", group: "Shops", words: "clothes fashion boutique apparel", page: "clothing-retailing", from: 65000, sizes: [
      [250000, [72, 85], [39, 55], [14, 22], [11, 19], [2, 4]],
      [500000, [78, 88], [46, 58], [11, 19], [8, 14], [1, 2]],
      [Infinity, [83, 91], [48, 57], [12, 18], [5, 10], [1, 1]]] },
    { id: "footwear-retailing", name: "Shoe shop", like: "shoe shops", kind: "shop", group: "Shops", note: "Not shoe repairs.", words: "footwear shoes", page: "footwear-retailing", from: 65000, sizes: [
      [180000, [66, 82], [40, 59], null, [11, 19], [3, 5]],
      [600000, [78, 87], [51, 59], null, [8, 14], [2, 3]],
      [Infinity, [84, 91], [48, 56], null, [6, 10], [0, 1]]] },
    { id: "watch-and-jewellery-retailing", name: "Jewellery or watch shop", like: "jewellery shops", kind: "shop", group: "Shops", words: "jeweller jewelry watches", page: "watch-and-jewellery-retailing", from: 65000, sizes: [
      [250000, [65, 79], [30, 44], [15, 26], [9, 19], [3, 5]],
      [750000, [73, 85], [37, 50], [13, 21], [7, 14], [1, 2]],
      [Infinity, [82, 91], [44, 56], [12, 20], [5, 10], [0, 1]]] },
    { id: "book-retailing", name: "Bookshop", like: "bookshops", kind: "shop", group: "Shops", note: "Newsagents and stationery shops have their own entry.", words: "book store books", page: "book-retailing", from: 65000, sizes: [
      [250000, [64, 82], [29, 51], null, [14, 19], [2, 5]],
      [750000, [75, 90], [45, 57], null, [9, 14], [1, 2]],
      [Infinity, [88, 93], [53, 56], null, [6, 11], [0, 1]]] },
    { id: "newsagents", name: "Newsagent", like: "newsagents", kind: "shop", group: "Shops", note: "Not post offices or delivery-only rounds.", words: "newsagency lotto papers", page: "newsagents", from: 65000, sizes: [
      [500000, [77, 88], [42, 59], null, [9, 16], [2, 3]],
      [1000000, [83, 91], [47, 62], null, [7, 14], [1, 2]],
      [Infinity, [89, 95], [55, 81], null, [4, 9], [0, 1]]] },
    { id: "stationery-goods-retailing", name: "Stationery shop", like: "stationery shops", kind: "shop", group: "Shops", note: "Newsagents and bookshops have their own entry.", words: "office supplies", page: "stationery-goods-retailing", from: 65000, sizes: [
      [250000, [66, 82], [39, 58], null, [8, 13], [3, 4]],
      [750000, [81, 88], [47, 57], null, [6, 11], [1, 3]],
      [Infinity, [86, 93], [52, 63], null, [3, 6], [1, 2]]] },
    { id: "toy-and-game-retailing", name: "Toy or game shop", like: "toy shops", kind: "shop", group: "Shops", words: "toys games hobby", page: "toy-and-game-retailing", from: 65000, sizes: [
      [150000, [76, 85], [47, 63], null, [9, 16], [3, 5]],
      [550000, [77, 89], [51, 65], null, [8, 13], [2, 3]],
      [Infinity, [85, 92], [56, 64], null, [5, 8], [1, 1]]] },
    { id: "gift-stores", name: "Gift shop", like: "gift shops", kind: "shop", group: "Shops", note: "Not department or discount stores.", words: "gifts souvenirs cards", page: "gift-stores", from: 65000, sizes: [
      [150000, [77, 85], [44, 56], null, [13, 23], [3, 5]],
      [600000, [79, 88], [46, 55], null, [10, 18], [2, 3]],
      [Infinity, [84, 92], [48, 56], null, [7, 15], [1, 1]]] },
    { id: "discount-and-variety-stores", name: "Discount or variety store", like: "discount stores", kind: "shop", group: "Shops", words: "two dollar shop bargain", page: "discount-and-variety-stores", from: 65000, sizes: [
      [250000, [79, 88], [42, 53], null, [20, 30], [2, 3]],
      [600000, [83, 92], [47, 52], null, [19, 25], [1, 2]],
      [Infinity, [86, 93], [47, 55], null, [12, 21], [1, 1]]] },
    { id: "homewares-retailing", name: "Homewares shop", like: "homewares shops", kind: "shop", group: "Shops", words: "kitchenware home decor", page: "homewares-retailing", from: 65000, sizes: [
      [250000, [72, 85], [41, 55], [15, 20], [11, 20], [3, 5]],
      [900000, [81, 91], [47, 56], [11, 19], [9, 18], [1, 2]],
      [Infinity, [86, 93], [49, 60], [12, 18], [5, 12], [1, 1]]] },
    { id: "manchester-and-other-textile-goods-retailing", name: "Bedding, linen or fabric shop", like: "linen and fabric shops", kind: "shop", group: "Shops", words: "manchester curtains towels textiles", page: "manchester-and-other-textile-goods-retailing", from: 65000, sizes: [
      [150000, [64, 83], [38, 53], null, [10, 17], [4, 6]],
      [500000, [74, 86], [42, 54], null, [8, 14], [2, 3]],
      [Infinity, [81, 90], [46, 56], null, [4, 8], [1, 2]]] },
    { id: "craft-shops", name: "Craft shop", like: "craft shops", kind: "shop", group: "Shops", words: "art supplies sewing yarn", page: "craft-shops", from: 65000, sizes: [
      [150000, [66, 84], [35, 51], null, [13, 20], [3, 5]],
      [Infinity, [75, 90], [38, 53], null, [6, 12], [1, 3]]] },
    { id: "furniture-retailing", name: "Furniture shop", like: "furniture shops", kind: "shop", group: "Shops", note: "Not white goods or electrical shops.", words: "sofas beds", page: "furniture-retailing", from: 65000, sizes: [
      [500000, [73, 86], [42, 55], [12, 20], [11, 19], [3, 5]],
      [1000000, [81, 91], [47, 57], [10, 17], [8, 14], [1, 2]],
      [Infinity, [87, 95], [52, 58], [10, 14], [7, 11], [1, 1]]] },
    { id: "floor-covering-retailing", name: "Flooring shop", like: "flooring shops", kind: "shop", group: "Shops", note: "Not if you mainly install floors.", words: "carpet tiles timber floor covering", page: "floor-covering-retailing", from: 65000, sizes: [
      [800000, [66, 83], [35, 54], null, [6, 11], [3, 6]],
      [2000000, [85, 93], [48, 60], null, [5, 7], [1, 2]],
      [Infinity, [88, 93], [51, 64], null, [3, 5], [1, 1]]] },
    { id: "electrical-and-electronic-product-retailing", name: "Electrical or electronics shop", like: "electronics shops", kind: "shop", group: "Shops", words: "appliances white goods phones tv", page: "electrical-and-electronic-product-retailing", from: 65000, sizes: [
      [750000, [71, 87], [44, 61], null, [5, 10], [3, 5]],
      [2000000, [83, 92], [54, 67], null, [3, 6], [1, 2]],
      [Infinity, [89, 95], [59, 73], null, [2, 4], [1, 1]]] },
    { id: "computer-retailing", name: "Computer shop", like: "computer shops", kind: "shop", group: "Shops", note: "Not software developers or IT consultants.", words: "laptops pc it", page: "computer-retailing", from: 65000, sizes: [
      [200000, [64, 80], [40, 57], null, [7, 14], [4, 6]],
      [600000, [70, 85], [43, 56], null, [6, 9], [2, 3]],
      [Infinity, [82, 91], [49, 65], null, [2, 4], [1, 2]]] },
    { id: "entertainment-media-retailing", name: "Music, film or media shop", like: "media shops", kind: "shop", group: "Shops", note: "Not video games.", words: "records cd dvd movies", page: "entertainment-media-retailing", from: 65000, sizes: [
      [350000, [54, 75], [32, 51], null, [9, 13], [3, 5]],
      [Infinity, [76, 87], [39, 56], null, [4, 8], [1, 1]]] },
    { id: "musical-instruments-retail", name: "Musical instrument shop", like: "musical instrument shops", kind: "shop", group: "Shops", words: "guitar piano music", page: "musical-instruments-retail", from: 65000, sizes: [
      [285000, [58, 83], [40, 55], null, [10, 13], [3, 5]],
      [765000, [81, 87], [51, 63], null, [6, 9], [1, 3]],
      [Infinity, [87, 93], [57, 68], null, [4, 7], [0, 1]]] },
    { id: "sports-camping-and-fishing-retailing", name: "Sports, camping or fishing shop", like: "sports and outdoor shops", kind: "shop", group: "Shops", words: "sporting goods outdoor bait tackle", page: "sports-camping-and-fishing-retailing", from: 65000, sizes: [
      [250000, [68, 84], [45, 62], [14, 22], [7, 14], [3, 6]],
      [750000, [78, 88], [53, 63], [11, 19], [6, 10], [2, 3]],
      [Infinity, [86, 92], [58, 66], [10, 16], [4, 6], [1, 1]]] },
    { id: "pets-and-pet-supply-retailing", name: "Pet shop", like: "pet shops", kind: "shop", group: "Shops", note: "Not livestock or farm supplies.", words: "pets aquarium pet food", page: "pets-and-pet-supply-retailing", from: 65000, sizes: [
      [250000, [55, 79], [30, 54], null, [10, 18], [4, 7]],
      [750000, [80, 88], [39, 55], null, [7, 13], [1, 3]],
      [Infinity, [85, 93], [54, 64], null, [4, 7], [1, 1]]] },
    { id: "florists", name: "Florist", like: "florists", kind: "fresh", group: "Shops", words: "flowers", page: "florists", from: 65000, sizes: [
      [300000, [68, 82], [40, 51], [13, 23], [8, 14], [3, 5]],
      [600000, [78, 88], [43, 50], [14, 22], [7, 11], [2, 3]],
      [Infinity, [83, 91], [45, 53], [16, 23], [4, 8], [1, 2]]] },
    { id: "garden-supplies-retailing", name: "Garden centre or nursery", like: "garden centres", kind: "shop", group: "Shops", note: "Not hardware shops or landscapers.", words: "plants garden supplies", page: "garden-supplies-retailing", from: 65000, sizes: [
      [250000, [67, 83], [34, 50], null, [8, 14], [4, 7]],
      [750000, [74, 88], [39, 53], null, [5, 9], [2, 4]],
      [Infinity, [84, 92], [46, 56], null, [3, 6], [2, 4]]] },
    { id: "lawn-mower-retailing", name: "Lawn mower shop", like: "lawn mower shops", kind: "shop", group: "Shops", words: "mowers outdoor power", page: "lawn-mower-retailing", from: 65000, sizes: [
      [550000, [75, 83], [48, 62], null, null, [2, 3]],
      [1450000, [85, 91], [59, 64], null, null, [1, 2]],
      [Infinity, [89, 94], [64, 69], null, null, [1, 1]]] },
    { id: "hardware-and-building-supplies-retailing", name: "Hardware or building supplies shop", like: "hardware shops", kind: "shop", group: "Shops", words: "timber tools paint", page: "hardware-and-building-supplies-retailing", from: 65000, sizes: [
      [400000, [72, 84], [47, 63], [15, 23], [7, 12], [3, 5]],
      [1000000, [82, 91], [56, 66], [10, 19], [5, 8], [1, 3]],
      [Infinity, [87, 93], [61, 69], [10, 15], [3, 5], [1, 2]]] },
    { id: "picture-framing-retailing", name: "Picture framer", like: "picture framers", kind: "shop", group: "Shops", words: "framing frames art", page: "picture-framing-retailing", from: 55000, sizes: [
      [140000, [56, 73], [26, 34], null, [15, 22], [3, 5]],
      [260000, [60, 76], [25, 33], null, [12, 18], [3, 4]],
      [Infinity, [69, 84], [26, 31], null, [10, 14], [1, 3]]] },
    { id: "pharmacy", name: "Pharmacy", like: "pharmacies", kind: "shop", group: "Shops", words: "chemist", page: "pharmacy", from: 400000, sizes: [
      [1500000, [86, 92], [61, 67], [10, 15], [3, 5], [0, 1]],
      [3500000, [87, 93], [63, 67], [10, 14], [3, 4], [0, 0]],
      [Infinity, [89, 94], [66, 70], [10, 13], [2, 4], [0, 0]]] },
    { id: "tobacco-retailing", name: "Tobacconist", like: "tobacconists", kind: "shop", group: "Shops", words: "tobacco cigarettes smoke", page: "tobacco-retailing", from: 100000, sizes: [
      [700000, [84, 93], [66, 78], null, [6, 8], [1, 2]],
      [1500000, [91, 95], [78, 86], null, [4, 6], [0, 1]],
      [Infinity, [94, 97], [86, 90], null, [2, 3], [0, 0]]] },
    { id: "fuel-retailing", name: "Service station", like: "service stations", kind: "shop", group: "Shops", words: "petrol fuel servo", page: "fuel-retailing", from: 75000, sizes: [
      [500000, [79, 91], [65, 79], null, null, [1, 3]],
      [2000000, [91, 96], [67, 81], null, null, [0, 1]],
      [Infinity, [96, 98], [79, 88], null, null, [0, 0]]] },
    { id: "air-conditioning-refrigeration-and-heating-services", name: "Air conditioning, refrigeration or heating", like: "air conditioning and heating businesses", kind: "trade", group: "Trades", words: "aircon hvac fridge cooling", page: "air-conditioning-refrigeration-and-heating-services", from: 50000, sizes: [
      [150000, [54, 73], [26, 45], null, [4, 8], [7, 10]],
      [600000, [65, 78], [34, 49], null, [3, 6], [4, 6]],
      [Infinity, [79, 89], [41, 53], null, [2, 3], [2, 4]]] },
    { id: "alarm-systems-installation-fire-and-security", name: "Alarm installer", like: "alarm installers", kind: "trade", group: "Trades", note: "Not car alarms or video surveillance.", words: "security fire alarms", page: "alarm-systems-installation-fire-and-security", from: 50000, sizes: [
      [150000, [53, 71], [20, 40], [23, 39], [6, 9], [6, 10]],
      [600000, [59, 76], [27, 41], [17, 31], [3, 6], [5, 7]],
      [Infinity, [76, 87], [31, 43], [22, 36], [2, 3], [2, 4]]] },
    { id: "blocklaying-services", name: "Blocklayer", like: "blocklayers", kind: "trade", group: "Trades", note: "Not bricklayers, pavers or builders.", words: "block laying retaining walls", page: "blocklaying-services", from: 75000, sizes: [
      [155000, [38, 57], null, null, null, [7, 10]],
      [500000, [58, 71], null, null, null, [6, 9]],
      [Infinity, [78, 88], null, null, null, [2, 4]]] },
    { id: "bricklaying-services", name: "Bricklayer", like: "bricklayers", kind: "trade", group: "Trades", note: "Not blocklayers, pavers or builders.", words: "brickie bricks", page: "bricklaying-services", from: 50000, sizes: [
      [150000, [29, 46], null, [23, 38], null, [7, 11]],
      [350000, [51, 68], null, [29, 43], null, [5, 7]],
      [Infinity, [70, 84], null, [35, 49], null, [3, 4]]] },
    { id: "cabinet-makers", name: "Cabinet maker", like: "cabinet makers", kind: "trade", group: "Trades", words: "kitchens joinery wardrobes shopfitting", page: "cabinet-makers", from: 100000, sizes: [
      [300000, [53, 71], [21, 40], [18, 30], [7, 11], [5, 8]],
      [900000, [72, 84], [34, 45], [16, 28], [5, 7], [3, 4]],
      [Infinity, [82, 90], [38, 48], [22, 32], [3, 5], [1, 2]]] },
    { id: "carpenter", name: "Carpenter", like: "carpenters", kind: "trade", group: "Trades", note: "Cabinet makers have their own entry.", words: "chippy formwork doors framing", page: "carpentry-services", from: 50000, sizes: [
      [110000, [32, 50], null, [24, 39], null, [8, 12]],
      [400000, [46, 66], null, [21, 35], null, [5, 8]],
      [Infinity, [76, 87], null, [27, 43], null, [2, 4]]] },
    { id: "carpet-laying-services", name: "Carpet or floor layer", like: "carpet layers", kind: "trade", group: "Trades", words: "flooring lino cork installer", page: "carpet-laying-services", from: 50000, sizes: [
      [100000, [32, 45], null, [26, 38], null, [8, 11]],
      [250000, [37, 55], null, [21, 34], null, [6, 9]],
      [Infinity, [60, 79], null, [26, 42], null, [3, 5]]] },
    { id: "cement-rendering", name: "Renderer", like: "renderers", kind: "trade", group: "Trades", words: "cement rendering", page: "cement-rendering", from: 50000, sizes: [
      [150000, [37, 52], null, [20, 32], null, [7, 11]],
      [400000, [61, 77], null, [25, 38], null, [5, 7]],
      [Infinity, [75, 89], null, [32, 44], null, [2, 4]]] },
    { id: "concreting-services", name: "Concreter", like: "concreters", kind: "trade", group: "Trades", words: "concrete driveway slab", page: "concreting-services", from: 50000, sizes: [
      [200000, [38, 59], null, null, null, [7, 12]],
      [500000, [63, 77], null, null, null, [5, 8]],
      [Infinity, [76, 87], null, null, null, [3, 5]]] },
    { id: "electrician", name: "Electrician", like: "electricians", kind: "trade", group: "Trades", note: "Not auto electricians or air conditioning.", words: "sparky electrical", page: "electrical-services", from: 50000, sizes: [
      [200000, [51, 68], [22, 34], [21, 35], null, [6, 10]],
      [500000, [59, 75], [26, 36], [17, 30], null, [4, 7]],
      [Infinity, [75, 86], [30, 41], [23, 34], null, [3, 4]]] },
    { id: "fence-construction", name: "Fencer", like: "fencers", kind: "trade", group: "Trades", words: "fencing fences gates", page: "fence-construction", from: 50000, sizes: [
      [250000, [59, 71], [27, 45], [16, 25], null, [6, 9]],
      [400000, [66, 77], [33, 47], [14, 23], null, [4, 7]],
      [Infinity, [75, 85], [38, 49], [16, 26], null, [3, 5]]] },
    { id: "glazing-services", name: "Glazier", like: "glaziers", kind: "trade", group: "Trades", words: "glass windows", page: "glazing-services", from: 50000, sizes: [
      [200000, [46, 65], [19, 36], null, [4, 8], [7, 10]],
      [600000, [62, 76], [28, 44], null, [4, 7], [4, 6]],
      [Infinity, [77, 88], [36, 47], null, [3, 4], [2, 4]]] },
    { id: "landscaper", name: "Landscaper", like: "landscapers", kind: "trade", group: "Trades", note: "For building gardens, not mowing them.", words: "landscaping paving garden", page: "landscape-construction", from: 50000, sizes: [
      [200000, [46, 64], [15, 30], [18, 29], null, [7, 11]],
      [500000, [63, 77], [24, 36], [17, 28], null, [4, 7]],
      [Infinity, [76, 86], [27, 38], [24, 34], null, [3, 5]]] },
    { id: "painter", name: "Painter", like: "painters", kind: "trade", group: "Trades", note: "Not interior decorating or sign writing.", words: "painting decorator", page: "painting-services", from: 50000, sizes: [
      [150000, [36, 51], [13, 19], [22, 35], null, [7, 11]],
      [600000, [54, 71], [14, 21], [26, 40], null, [4, 6]],
      [Infinity, [74, 86], [14, 21], [36, 49], null, [2, 4]]] },
    { id: "plastering-and-ceiling-services", name: "Plasterer", like: "plasterers", kind: "trade", group: "Trades", note: "Renderers have their own entry.", words: "plastering ceilings gyprock", page: "plastering-and-ceiling-services", from: 50000, sizes: [
      [300000, [35, 55], [12, 22], [24, 40], null, [7, 10]],
      [1000000, [68, 82], [19, 29], [30, 45], null, [3, 5]],
      [Infinity, [84, 93], [24, 33], [34, 50], null, [1, 2]]] },
    { id: "plumber", name: "Plumber", like: "plumbers", kind: "trade", group: "Trades", words: "plumbing gas drains hot water", page: "plumbing-services", from: 50000, sizes: [
      [150000, [50, 66], [20, 33], [21, 34], null, [7, 11]],
      [600000, [59, 74], [26, 35], [16, 27], null, [5, 7]],
      [Infinity, [75, 86], [29, 38], [23, 33], null, [3, 5]]] },
    { id: "roofing-services-includes-roof-tiling-guttering-and-metal-roofing", name: "Roofer", like: "roofers", kind: "trade", group: "Trades", words: "roof tiling guttering gutters metal roofing", page: "roofing-services-includes-roof-tiling-guttering-and-metal-roofing", from: 50000, sizes: [
      [325000, [43, 63], null, [20, 33], null, [6, 10]],
      [900000, [65, 80], null, [22, 35], null, [4, 6]],
      [Infinity, [80, 89], null, [23, 33], null, [2, 3]]] },
    { id: "tiling-services-floor-and-wall", name: "Tiler", like: "tilers", kind: "trade", group: "Trades", words: "tiling tiles", page: "tiling-services-floor-and-wall", from: 50000, sizes: [
      [150000, [36, 52], [12, 19], null, null, [7, 11]],
      [600000, [53, 71], [14, 21], null, null, [5, 7]],
      [Infinity, [79, 90], [15, 25], null, null, [2, 3]]] },
    { id: "timber-floor-sanding", name: "Floor sander", like: "floor sanders", kind: "trade", group: "Trades", words: "floor sanding polishing timber", page: "timber-floor-sanding", from: 50000, sizes: [
      [100000, [42, 56], [17, 26], null, null, [7, 12]],
      [200000, [44, 62], [19, 27], null, null, [6, 9]],
      [Infinity, [59, 78], [20, 28], null, null, [4, 6]]] },
    { id: "mowing", name: "Lawn mowing or gardening", like: "mowing and gardening businesses", kind: "trade", group: "Home and business services", words: "gardener mower lawns trees", page: "lawn-mowing-and-garden-services", from: 50000, sizes: [
      [90000, [36, 51], null, [25, 37], null, [9, 14]],
      [175000, [41, 58], null, [20, 32], null, [7, 11]],
      [Infinity, [58, 74], null, [24, 37], null, [5, 8]]] },
    { id: "cleaner", name: "Commercial cleaner", like: "commercial cleaners", kind: "trade", group: "Home and business services", note: "Offices, shops, schools and factories.", words: "cleaning office cleaner", page: "cleaning-services-building-and-other-industrial", from: 50000, sizes: [
      [115000, [30, 53], null, [31, 48], null, [7, 11]],
      [250000, [46, 69], null, [29, 47], null, [5, 9]],
      [Infinity, [69, 85], null, [35, 56], null, [3, 5]]] },
    { id: "cleaning-services-carpet-rug-and-furniture-upholstery", name: "Carpet or upholstery cleaner", like: "carpet cleaners", kind: "trade", group: "Home and business services", words: "cleaning rugs", page: "cleaning-services-carpet-rug-and-furniture-upholstery", from: 65000, sizes: [
      [150000, [37, 58], null, null, null, [9, 13]],
      [300000, [43, 61], null, null, null, [7, 10]],
      [Infinity, [60, 75], null, null, null, [5, 7]]] },
    { id: "pest-control-services", name: "Pest control", like: "pest control businesses", kind: "trade", group: "Home and business services", words: "termites exterminator", page: "pest-control-services", from: 50000, sizes: [
      [150000, [43, 62], null, [28, 40], null, [9, 13]],
      [400000, [45, 66], null, [20, 38], null, [6, 9]],
      [Infinity, [64, 81], null, [25, 38], null, [5, 7]]] },
    { id: "domestic-appliance-repair-and-maintenance", name: "Appliance repairer", like: "appliance repairers", kind: "trade", group: "Home and business services", words: "washing machine fridge repairs white goods", page: "domestic-appliance-repair-and-maintenance", from: 50000, sizes: [
      [150000, [48, 67], [20, 35], null, [6, 12], [7, 11]],
      [600000, [59, 76], [29, 42], null, [4, 8], [5, 7]],
      [Infinity, [77, 88], [36, 48], null, [2, 4], [3, 4]]] },
    { id: "laundry-and-dry-cleaning-services", name: "Laundry or dry cleaner", like: "laundries and dry cleaners", kind: "workshop", group: "Home and business services", words: "laundrette drycleaning", page: "laundry-and-dry-cleaning-services", from: 65000, sizes: [
      [150000, [62, 76], null, null, [21, 33], [4, 7]],
      [600000, [63, 79], null, null, [14, 22], [3, 5]],
      [Infinity, [75, 87], null, null, [7, 13], [2, 3]]] },
    { id: "printing", name: "Printer", like: "printers", kind: "workshop", group: "Home and business services", note: "Printing support has its own entry.", words: "printing print shop labels stationery", page: "printing", from: 65000, sizes: [
      [200000, [64, 81], [26, 43], [22, 34], [8, 14], [4, 6]],
      [500000, [72, 84], [30, 43], [18, 29], [7, 11], [2, 4]],
      [Infinity, [80, 89], [33, 46], [19, 28], [4, 6], [1, 2]]] },
    { id: "printing-support-services", name: "Printing support", like: "printing support businesses", kind: "workshop", group: "Home and business services", note: "Design, typesetting, binding and finishing.", words: "graphic design prepress bookbinding", page: "printing-support-services", from: 65000, sizes: [
      [300000, [59, 79], [26, 44], [19, 30], [7, 13], [4, 6]],
      [900000, [68, 83], [30, 44], [16, 27], [6, 9], [2, 3]],
      [Infinity, [81, 90], [35, 51], [18, 28], [4, 6], [1, 2]]] },
    { id: "architectural-services", name: "Architect", like: "architects", kind: "office", group: "Home and business services", words: "architecture building design landscape", page: "architectural-services", from: 135000, sizes: [
      [220000, [29, 56], null, null, [5, 10], [3, 5]],
      [400000, [40, 65], null, null, [5, 8], [2, 4]],
      [Infinity, [61, 79], null, null, [4, 6], [1, 2]]] },
    { id: "automotive-electrical-services", name: "Auto electrician", like: "auto electricians", kind: "workshop", group: "Cars and machinery", words: "automotive electrical car", page: "automotive-electrical-services", from: 50000, sizes: [
      [250000, [58, 74], [28, 42], [19, 29], [7, 12], [5, 8]],
      [750000, [65, 80], [33, 43], [16, 25], [5, 8], [3, 5]],
      [Infinity, [79, 87], [37, 46], [20, 28], [3, 5], [2, 3]]] },
    { id: "panel-beating-and-smash-repairs", name: "Panel beater or smash repairer", like: "panel beaters", kind: "workshop", group: "Cars and machinery", words: "spray painting car body crash", page: "panel-beating-and-smash-repairs", from: 50000, sizes: [
      [150000, [46, 67], [17, 31], [21, 33], [12, 19], [5, 8]],
      [300000, [51, 73], [19, 35], [18, 29], [9, 15], [4, 6]],
      [Infinity, [73, 86], [34, 45], [20, 29], [4, 7], [1, 3]]] },
    { id: "machinery-and-equipment-repair-and-maintenance", name: "Machinery or equipment repairer", like: "machinery repairers", kind: "workshop", group: "Cars and machinery", note: "Industrial and commercial equipment. The tax office has no figures for car mechanics.", words: "plant industrial equipment repairs", page: "machinery-and-equipment-repair-and-maintenance", from: 50000, sizes: [
      [200000, [47, 68], [17, 35], [22, 38], [6, 11], [6, 10]],
      [600000, [54, 76], [19, 39], [19, 36], [4, 8], [4, 7]],
      [Infinity, [77, 87], [31, 49], [19, 34], [2, 4], [2, 4]]] },
    { id: "motor-vehicle-parts-and-batteries-retailing", name: "Car parts or battery shop", like: "car parts shops", kind: "shop", group: "Cars and machinery", words: "auto parts spares batteries", page: "motor-vehicle-parts-and-batteries-retailing", from: 65000, sizes: [
      [400000, [69, 85], [42, 61], [14, 24], [7, 12], [3, 6]],
      [1250000, [80, 90], [50, 62], [11, 18], [5, 7], [2, 3]],
      [Infinity, [86, 92], [55, 64], [11, 16], [3, 5], [1, 2]]] },
    { id: "motor-vehicle-retail-new-and-used", name: "Car yard", like: "car yards", kind: "shop", group: "Cars and machinery", note: "Not motorcycles.", words: "car dealer used cars dealership vehicle sales", page: "motor-vehicle-retail-new-and-used", from: 75000, sizes: [
      [500000, [75, 89], [60, 78], null, [6, 11], [2, 5]],
      [1500000, [87, 93], [67, 82], null, [4, 7], [1, 3]],
      [Infinity, [91, 96], [76, 85], null, [2, 3], [0, 1]]] },
    { id: "tyre-retailing", name: "Tyre shop", like: "tyre shops", kind: "shop", group: "Cars and machinery", note: "Not general mechanics.", words: "tyres wheels tires", page: "tyre-retailing", from: 65000, sizes: [
      [1000000, [83, 91], [57, 67], [11, 17], [5, 7], [2, 3]],
      [2500000, [88, 93], [58, 65], [12, 16], [3, 5], [1, 2]],
      [Infinity, [90, 94], [61, 68], [12, 16], [3, 4], [1, 1]]] },
    { id: "courier-services", name: "Courier", like: "couriers", kind: "transport", group: "Transport", note: "Other delivery work has its own entry.", words: "parcels van", page: "courier-services", from: 50000, sizes: [
      [100000, [42, 58], null, null, null, [15, 23]],
      [300000, [48, 71], null, null, null, [14, 21]],
      [Infinity, [76, 89], null, null, null, [7, 17]]] },
    { id: "delivery-services", name: "Delivery service", like: "delivery businesses", kind: "transport", group: "Transport", note: "Deliveries for other businesses, like bread. Not couriers or post.", words: "deliveries distribution", page: "delivery-services", from: 50000, sizes: [
      [90000, [38, 56], null, null, null, [14, 21]],
      [210000, [48, 66], null, null, null, [14, 21]],
      [Infinity, [66, 82], null, null, null, [9, 20]]] },
    { id: "furniture-removalists", name: "Removalist", like: "removalists", kind: "transport", group: "Transport", words: "moving furniture removals", page: "furniture-removalists", from: 50000, sizes: [
      [125000, [43, 65], null, null, null, [12, 20]],
      [525000, [60, 79], null, null, null, [9, 16]],
      [Infinity, [78, 89], null, null, null, [6, 12]]] },
    { id: "road-freight-transport-services", name: "Road freight", like: "road freight businesses", kind: "transport", group: "Transport", words: "truck trucking haulage logistics driver", page: "road-freight-transport-services", from: 50000, sizes: [
      [200000, [52, 71], null, [25, 37], null, [14, 25]],
      [600000, [63, 80], null, [18, 31], null, [12, 28]],
      [Infinity, [78, 89], null, [21, 32], null, [5, 26]]] },
    { id: "towing-services", name: "Towing", like: "towing businesses", kind: "transport", group: "Transport", words: "tow truck", page: "towing-services", from: 50000, sizes: [
      [200000, [55, 70], null, [21, 35], [6, 11], [19, 30]],
      [500000, [61, 78], null, [16, 28], [4, 8], [13, 24]],
      [Infinity, [73, 86], null, [21, 32], [3, 6], [10, 20]]] },
    { id: "hairdresser", name: "Hairdresser", like: "hairdressers", kind: "salon", group: "Health, hair and beauty", note: "Barbers have their own entry.", words: "hair salon colour", page: "hairdressers", from: 50000, sizes: [
      [150000, [40, 57], [12, 18], [23, 36], [14, 21], [3, 5]],
      [300000, [58, 75], [11, 16], [25, 37], [11, 17], [2, 3]],
      [Infinity, [75, 86], [12, 16], [32, 44], [8, 13], [1, 2]]] },
    { id: "barber-and-men-s-hairdressing", name: "Barber", like: "barbers", kind: "salon", group: "Health, hair and beauty", words: "mens hair haircut", page: "barber-and-men-s-hairdressing", from: 65000, sizes: [
      [150000, [43, 61], null, [24, 40], [17, 24], [3, 5]],
      [Infinity, [65, 81], null, [32, 46], [11, 17], [1, 3]]] },
    { id: "beauty", name: "Beauty, nails or massage", like: "beauty businesses", kind: "salon", group: "Health, hair and beauty", note: "Not tanning studios.", words: "waxing skin lashes salon spa", page: "beauty-services", from: 65000, sizes: [
      [200000, [48, 69], null, [23, 35], [13, 21], [3, 5]],
      [400000, [69, 83], null, [25, 37], [12, 19], [2, 2]],
      [Infinity, [77, 88], null, [27, 39], [9, 16], [1, 2]]] },
    { id: "chiropractic-and-osteopathic-services", name: "Chiropractor or osteopath", like: "chiropractors and osteopaths", kind: "clinic", group: "Health, hair and beauty", note: "Physiotherapists have their own entry.", words: "chiro osteo", page: "chiropractic-and-osteopathic-services", from: 65000, sizes: [
      [200000, [34, 52], null, [23, 40], [13, 21], [3, 5]],
      [600000, [54, 71], null, [21, 38], [9, 14], [2, 3]],
      [Infinity, [67, 82], null, [26, 45], [6, 9], [1, 2]]] },
    { id: "dental-surgeons-general", name: "Dentist", like: "dentists", kind: "clinic", group: "Health, hair and beauty", note: "Dental specialists have their own entry.", words: "dental surgery", page: "dental-surgeons-general", from: 50000, sizes: [
      [435000, [55, 67], null, [25, 41], [9, 15], [1, 3]],
      [815000, [65, 73], null, [24, 37], [7, 10], [1, 1]],
      [Infinity, [67, 80], null, [23, 37], [4, 7], [0, 1]]] },
    { id: "dental-specialists", name: "Dental specialist", like: "dental specialists", kind: "clinic", group: "Health, hair and beauty", note: "General dentists have their own entry.", words: "orthodontist oral surgeon periodontist", page: "dental-specialists", from: 65000, sizes: [
      [300000, [43, 65], null, null, [8, 12], [2, 4]],
      [900000, [60, 73], null, null, [8, 12], [1, 2]],
      [Infinity, [59, 72], null, null, [4, 7], [0, 1]]] },
    { id: "physiotherapy-services", name: "Physiotherapist", like: "physiotherapists", kind: "clinic", group: "Health, hair and beauty", note: "Not if you only offer pilates, yoga, massage or acupuncture.", words: "physio", page: "physiotherapy-services", from: 75000, sizes: [
      [240000, [29, 50], null, [24, 44], [10, 16], [3, 5]],
      [600000, [52, 73], null, [29, 45], [9, 13], [2, 3]],
      [Infinity, [73, 84], null, [41, 52], [6, 9], [1, 1]]] },
    { id: "veterinary-services", name: "Vet", like: "vets", kind: "clinic", group: "Health, hair and beauty", words: "veterinary animal hospital", page: "veterinary-services", from: 100000, sizes: [
      [300000, [44, 67], [18, 28], null, [6, 11], [4, 7]],
      [800000, [55, 77], [20, 27], null, [5, 8], [2, 4]],
      [Infinity, [74, 84], [21, 25], null, [3, 5], [1, 1]]] },
    { id: "health-and-fitness-centres", name: "Gym or fitness centre", like: "gyms", kind: "class", group: "Classes and care", note: "The tax office labels one of these tables 2022–23.", words: "fitness exercise classes", page: "health-and-fitness-centres", from: 65000, sizes: [
      [175000, [40, 64], null, [21, 36], [14, 23], [4, 6]],
      [600000, [69, 83], null, [22, 35], [15, 23], [2, 3]],
      [Infinity, [72, 85], null, [19, 33], [13, 19], [1, 1]]] },
    { id: "sports-and-physical-recreation-instruction", name: "Sports instructor or coach", like: "sports instructors", kind: "class", group: "Classes and care", note: "Not shops that only sell sports gear.", words: "swimming tennis martial arts sport lessons coaching", page: "sports-and-physical-recreation-instruction", from: 50000, sizes: [
      [150000, [36, 58], null, null, [11, 20], [5, 8]],
      [600000, [56, 75], null, null, [9, 18], [2, 4]],
      [Infinity, [71, 85], null, null, [7, 13], [1, 2]]] },
    { id: "tutoring-and-coaching", name: "Tutor", like: "tutors", kind: "class", group: "Classes and care", note: "Extra help with school or study.", words: "tutoring coaching exam teaching lessons education", page: "tutoring-and-coaching", from: 50000, sizes: [
      [300000, [31, 63], null, [26, 43], [8, 16], [3, 6]],
      [800000, [57, 80], null, [25, 41], [6, 11], [1, 2]],
      [Infinity, [69, 87], null, [25, 43], [3, 9], [0, 1]]] },
    { id: "driving-schools-and-instructors", name: "Driving school or instructor", like: "driving schools", kind: "transport", group: "Classes and care", words: "driving lessons", page: "driving-schools-and-instructors", from: 50000, sizes: [
      [75000, [32, 45], null, null, null, [16, 22]],
      [165000, [34, 50], null, null, null, [12, 18]],
      [Infinity, [51, 70], null, null, null, [6, 14]]] },
    { id: "child-care-services", name: "Child care", like: "child care businesses", kind: "class", group: "Classes and care", note: "Not foster care or play centres.", words: "childcare family day care preschool after school", page: "child-care-services", from: 65000, sizes: [
      [200000, [42, 59], null, null, [10, 16], [4, 6]],
      [600000, [60, 77], null, null, [7, 12], [2, 4]],
      [Infinity, [79, 88], null, null, [8, 12], [0, 1]]] }
  ]
};
if (typeof module !== "undefined") module.exports = BENCHMARKS;
