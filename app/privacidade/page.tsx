import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { env } from "@/lib/env";

export const metadata: Metadata = { title: "Política de privacidade · PRESENCE" };

export default function PrivacyPage() {
  const email = env.contactEmail;
  return (
    <LegalPage title="Política de privacidade" updated="dezembro de 2026">
      <p>Esta política explica como o PRESENCE trata seus dados pessoais durante o programa beta, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).</p>
      <h2>Quais dados coletamos</h2>
      <ul>
        <li><strong>Conta:</strong> nome, e-mail e senha (a senha é armazenada de forma criptografada pelo nosso provedor de autenticação).</li>
        <li><strong>Perfil:</strong> cargo, área de atuação, objetivo e, se você quiser, uma situação profissional que está por vir.</li>
        <li><strong>Práticas:</strong> as respostas que você escreve nos exercícios, o feedback gerado e sua avaliação sobre ele.</li>
        <li><strong>Registros técnicos:</strong> data e hora de uso e registros de erro necessários para segurança e funcionamento.</li>
      </ul>
      <h2>Para que usamos</h2>
      <ul>
        <li>Criar e manter sua conta e sua jornada de prática.</li>
        <li>Gerar feedback personalizado com inteligência artificial.</li>
        <li>Medir, de forma agregada, se o produto está ajudando (ex.: quantas pessoas praticam por semana) e melhorá-lo.</li>
        <li>Garantir a segurança e evitar abusos (ex.: limite diário de uso).</li>
      </ul>
      <p>A base legal é a execução do serviço que você solicitou e o seu consentimento, registrado no cadastro.</p>
      <h2>Inteligência artificial</h2>
      <p>Para gerar o feedback, o texto da sua resposta, o enunciado do exercício e as informações do seu perfil são enviados à OpenAI, que atua como operadora de dados. Segundo as políticas da OpenAI para sua API, esses dados não são usados para treinar modelos. O feedback avalia apenas o texto — não fazemos diagnósticos psicológicos nem inferências sobre personalidade ou emoções.</p>
      <p><strong>Não inclua dados sensíveis</strong> (saúde, religião, orientação sexual etc.) nem informações confidenciais da sua empresa ou dados de outras pessoas nas respostas.</p>
      <h2>Com quem compartilhamos</h2>
      <p>Apenas com fornecedores necessários para o funcionamento: Supabase (banco de dados e autenticação), Vercel (hospedagem) e OpenAI (geração do feedback). Alguns desses fornecedores podem processar dados fora do Brasil, com salvaguardas contratuais. Não vendemos seus dados.</p>
      <h2>Por quanto tempo guardamos</h2>
      <p>Enquanto sua conta existir. Ao excluir a conta, apagamos perfil e práticas imediatamente da base principal; cópias de segurança dos fornecedores são eliminadas nos ciclos regulares deles.</p>
      <h2>Seus direitos</h2>
      <ul>
        <li><strong>Acesso e portabilidade:</strong> em Conta → “Baixar meus dados”.</li>
        <li><strong>Correção:</strong> em Conta → editar perfil.</li>
        <li><strong>Exclusão:</strong> em Conta → “Excluir conta”.</li>
        <li><strong>Dúvidas, revogação de consentimento ou outras solicitações:</strong> {email}.</li>
      </ul>
      <h2>Contato</h2>
      <p>Encarregado de dados (DPO) e contato do controlador: {email}.</p>
    </LegalPage>
  );
}
