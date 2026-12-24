// What to check for each cost. `all` suits every business; the others are added for that kind.
const ADVICE = {
  stock: {
    name: "Stock and materials",
    high: {
      food: ["Weigh what gets thrown out for one week, and check portion sizes against your recipes.", "Compare your main suppliers' prices with a year ago. Have your menu prices moved by as much?", "Look for food that went home or fed staff but was recorded as stock.", "Check that every sale is rung up, cash included."],
      salon: ["Check how much product each service uses, and whether the price still covers it.", "Look for products that staff or family used but were recorded as stock.", "Count what's on the shelf. Stock you haven't sold yet isn't this year's cost."],
      shop: ["Look at how much you sold at a discount, and whether you'd still order those lines.", "Count your stock. A wrong closing count changes this figure straight away.", "Compare supplier and freight prices with a year ago. Have your own prices moved by as much?"],
      trade: ["Pick five recent jobs and check that every material you used was charged to the customer.", "Compare supplier prices with the ones in your quotes.", "Check that subcontractors aren't recorded here. They belong with wages and contractors."]
    },
    low: {
      trade: ["If customers often supply their own materials, a low figure makes sense."],
      food: ["Careful portions, less waste or higher prices can all explain it."],
      salon: ["Higher prices, or services that use little product, can explain it."],
      shop: ["A bigger mark-up than other shops can explain it."],
      all: ["Check that supplier bills haven't been recorded under another cost.", "Count your stock. A wrong closing count can push this down."]
    },
    ask: "Is our closing stock right, and is anything in cost of sales that shouldn't be there?"
  },
  wages: {
    name: "Wages and contractors",
    high: {
      food: ["Put your roster beside your sales for each day. Which shifts don't pay for themselves?", "Check how much goes on weekends, public holidays and overtime."],
      salon: ["Compare paid hours with booked hours for each chair or room.", "Look at gaps, no-shows and quiet days in the roster."],
      shop: ["Put your roster beside your sales for each day. Which hours could one person cover?", "Check how much goes on weekends, public holidays and overtime."],
      trade: ["Compare the hours you paid for with the hours you charged for.", "Look at jobs that ran over the quote, and whether the extra was billed."],
      all: ["Check that pay to you or your family isn't in here. The tax office's range leaves it out."]
    },
    low: { all: ["If you or your family do much of the work unpaid, that explains it. It also means your profit is partly your own wage.", "Check that contractors aren't recorded under materials or another cost."] },
    ask: "Which of these payments went to me or my family, and are contractors recorded in the right place?"
  },
  rent: {
    name: "Rent",
    high: {
      all: ["Find the date of your next rent review and the notice you have to give before the lease ends.", "Check whether outgoings like rates and cleaning are included, and compare them with the lease.", "Look at rents for similar places nearby before you negotiate.", "Ask whether you use all the space, and if your lease lets you share it."]
    },
    low: { all: ["A low rent is usually good news. If you own the building or a relative does, check with your accountant how the rent is set."] },
    ask: "What can we afford in rent at our current sales, and what should we ask for at the next review?"
  },
  vehicle: {
    name: "Vehicle",
    high: {
      trade: ["Look at travel between jobs. Do you charge for it, or for long distances?"],
      all: ["Check that private trips aren't in here. A logbook shows the business share.", "Check that loan repayments aren't recorded as a cost. Only the interest and depreciation are.", "Compare insurance and fuel card prices. They're easy to leave alone for years."]
    },
    low: { all: ["Check that fuel and insurance haven't been recorded under another cost."] },
    ask: "Are we claiming the right business share of the vehicles, and is our logbook still valid?"
  },
  all: {
    name: "Everything else",
    high: { all: ["List every payment that repeats, like software, insurance, phone and bank fees. Cancel or re-quote the biggest three.", "Look for one-off costs this year, such as repairs or legal bills. They may explain it.", "Check that big equipment purchases aren't recorded as everyday costs."] },
    ask: "What are our five biggest costs outside stock, wages and rent, and which are new this year?"
  }
};
// Kinds of business added with the full list. Some share the tips above.
Object.assign(ADVICE.stock.high, {
  workshop: ADVICE.stock.high.trade,
  fresh: ["Weigh what gets thrown out for one week. Which lines do you order too much of?", "Compare supplier prices with a year ago. Have your shelf prices moved by as much?", "Look for goods that you, family or staff took home but were recorded as stock.", "Check that every sale is rung up, cash included."],
  clinic: ["Check that medicines and supplies used in a visit are on the bill.", "Look at what expires on the shelf before it's used.", "Compare supplier prices with the ones your fees are based on."]
});
Object.assign(ADVICE.stock.low, {
  workshop: ["If much of your work is labour, or customers supply their own parts, a low figure makes sense."],
  fresh: ["Less waste or higher prices can explain it."],
  clinic: ["If you sell few products, a low figure makes sense."]
});
Object.assign(ADVICE.wages.high, {
  workshop: ADVICE.wages.high.trade,
  fresh: ADVICE.wages.high.shop,
  transport: ["Compare the hours you paid for with the hours on paid jobs.", "Look at waiting time and empty return trips. Does your price cover them?"],
  clinic: ["Compare paid hours with booked hours for each practitioner.", "Look at gaps and missed appointments. Do you charge for them?"],
  class: ["Compare what you pay for each class or session with how full it is.", "Look at quiet times, and whether one person could cover them."]
});
ADVICE.vehicle.high.transport = ["Work out fuel, tyres and servicing for each kilometre, and compare it with last year.", "Look at empty trips and waiting time. Does your price cover them?"];
if (typeof module !== "undefined") module.exports = ADVICE;
