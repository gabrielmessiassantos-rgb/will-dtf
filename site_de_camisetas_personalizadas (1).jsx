import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectItem } from "@/components/ui/select";
import { motion } from "framer-motion";

export default function LojaCamisetasPro() {
  const [texto, setTexto] = useState("");
  const [cor, setCor] = useState("Branca");
  const [tamanho, setTamanho] = useState("M");
  const [carrinho, setCarrinho] = useState([]);

  const adicionarCarrinho = () => {
    if (!texto.trim()) return;

    const item = {
      texto,
      cor,
      tamanho,
      preco: 59.9,
    };

    setCarrinho([...carrinho, item]);
    setTexto("");
  };

  const total = carrinho.reduce((acc, item) => acc + item.preco, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto grid gap-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center"
      >
        👕 Loja Profissional de Camisetas
      </motion.h1>

      {/* Criar camiseta */}
      <Card className="p-4 shadow-xl rounded-2xl">
        <CardContent className="grid gap-4">
          <h2 className="text-2xl font-semibold">Personalize sua camiseta</h2>

          <Input
            placeholder="Texto da estampa"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-4">
            <select
              className="p-2 border rounded-xl"
              value={cor}
              onChange={(e) => setCor(e.target.value)}
            >
              <option>Branca</option>
              <option>Preta</option>
              <option>Azul</option>
              <option>Vermelha</option>
            </select>

            <select
              className="p-2 border rounded-xl"
              value={tamanho}
              onChange={(e) => setTamanho(e.target.value)}
            >
              <option>P</option>
              <option>M</option>
              <option>G</option>
              <option>GG</option>
            </select>
          </div>

          <Button onClick={adicionarCarrinho}>
            Adicionar ao carrinho
          </Button>
        </CardContent>
      </Card>

      {/* Carrinho */}
      <Card className="p-4 shadow-xl rounded-2xl">
        <CardContent className="grid gap-4">
          <h2 className="text-2xl font-semibold">Carrinho</h2>

          {carrinho.length === 0 && <p>Carrinho vazio.</p>}

          {carrinho.map((item, index) => (
            <div key={index} className="p-3 border rounded-xl">
              <p><strong>Estampa:</strong> {item.texto}</p>
              <p><strong>Cor:</strong> {item.cor}</p>
              <p><strong>Tamanho:</strong> {item.tamanho}</p>
              <p><strong>Preço:</strong> R$ {item.preco}</p>
            </div>
          ))}

          {carrinho.length > 0 && (
            <div className="grid gap-3">
              <p className="text-lg font-bold">Total: R$ {total.toFixed(2)}</p>

              <Button className="bg-green-600 hover:bg-green-700">
                Finalizar com Pix
              </Button>

              <Button variant="outline">
                Pagar com Cartão
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Rodapé */}
      <footer className="text-center text-sm opacity-70">
        © 2026 Sua Loja - Todos os direitos reservados
      </footer>
    </div>
  );
}
