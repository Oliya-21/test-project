import { data } from "./season";

const dataArray = Object.entries(data)

let maxIncomeSeason = dataArray[0]

dataArray.forEach(([season, info]) => {
// ищем самый прибыльный сезон
if(info.income > maxIncomeSeason[1].income){
    maxIncomeSeason = [season, info]
}
});
console.log("Самый прибыльный сезон", maxIncomeSeason[0]);
console.log("Доход в этом сезоне", maxIncomeSeason[1].income);

