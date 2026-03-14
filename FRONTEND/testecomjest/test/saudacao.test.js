const saudacao = require("../saudacao")

test("deve retornar uma saudação corretamente", 
    ()=>{
    expect(saudacao("Jef")).toBe("Olá, Jef!");
});