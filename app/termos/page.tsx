import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { env } from "@/lib/env";

export const metadata: Metadata = { title: "Termos de uso · PRESENCE" };

export default function TermsPage() {
  return (
    <LegalPage title="Termos de uso" updated="dezembro de 2026">
      <p>Ao criar uma conta no PRESENCE você concorda com estes termos. Leia também a Política de privacidade.</p>
      <h2>O que é o PRESENCE</h2>
      <p>Uma plataforma de prática de comunicação e presença profissional, atualmente em <strong>versão beta</strong>: gratuita, em teste, e que pode mudar, apresentar falhas ou ficar indisponível sem aviso prévio.</p>
      <h2>Sobre o feedback de IA</h2>
      <ul>
        <li>O feedback é gerado automaticamente por inteligência artificial e pode conter erros ou imprecisões.</li>
        <li>Ele é um apoio educacional — não substitui orientação profissional de carreira, psicológica, jurídica ou médica.</li>
        <li>As decisões que você tomar a partir dele são de sua responsabilidade.</li>
      </ul>
      <h2>Seu uso</h2>
      <ul>
        <li>Você deve ter 18 anos ou mais.</li>
        <li>Mantenha sua senha em sigilo; a conta é pessoal.</li>
        <li>Não envie conteúdo ilegal, ofensivo, dados de terceiros ou informações confidenciais da sua empresa.</li>
        <li>Não tente burlar limites de uso, acessar dados de outras pessoas ou usar o serviço para outros fins.</li>
      </ul>
      <p>Podemos limitar ou encerrar contas que violem estes termos.</p>
      <h2>Seu conteúdo</h2>
      <p>As respostas que você escreve continuam sendo suas. Você nos autoriza a processá-las para gerar seu feedback e, de forma agregada e anônima, para melhorar o produto.</p>
      <h2>Responsabilidade</h2>
      <p>Durante o beta, o serviço é oferecido “no estado em que se encontra”, na medida permitida pela lei.</p>
      <h2>Contato</h2>
      <p>{env.contactEmail}</p>
    </LegalPage>
  );
}
