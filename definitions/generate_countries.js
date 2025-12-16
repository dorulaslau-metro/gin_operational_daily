const { countries } = require("../includes/countries");
const { gin_operational_XX } = require("../includes/queries");

countries.forEach((c) => {
    publish(`gin_operational_${c.iso2}`, {
        type: "table", 
        schema: "Country_dashboards"
    }).query(gin_operational_XX(c));

});
