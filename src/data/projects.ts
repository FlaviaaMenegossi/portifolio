import agendaContato from '../assets/images/projects/agenda-contato.webp';
import calculadoraImc from '../assets/images/projects/calculadora-imc.webp';
import efood from '../assets/images/projects/efood.webp';
import landingpageFernanda from '../assets/images/projects/landingpage-fernanda.webp';
import patinha from '../assets/images/projects/patinha.webp';
import conviteCasamento from '../assets/images/projects/convite-casamento.webp';

export type Project = {
  title: string;
  description: string;
  stack: string[];
  image: string;
  link: string;
  repo: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Agenda de Contatos',
    description:
      'Gerenciador de contatos com categorias, busca e edição. Estado global com Redux Toolkit e tipagem de ponta a ponta.',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'styled-components'],
    image: agendaContato,
    link: 'https://agenda-contato-three.vercel.app',
    repo: 'https://github.com/FlaviaaMenegossi/agenda-contato',
    featured: true,
  },
  {
    title: 'Calculadora de IMC',
    description: 'Monitor de saúde em etapas que calcula o IMC em tempo real, com tema claro e escuro.',
    stack: ['React', 'Vite'],
    image: calculadoraImc,
    link: 'https://calculadora-imc-liart-eight.vercel.app',
    repo: 'https://github.com/FlaviaaMenegossi/calculadora-imc',
  },
  {
    title: 'Landing page Fernanda Menegossi',
    description:
      'Site profissional feito do zero, com animações ao rolar, conteúdo vindo de uma API e formulário com validação.',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Formik'],
    image: landingpageFernanda,
    link: 'https://projeto-landingpage-fernanda.vercel.app',
    repo: 'https://github.com/FlaviaaMenegossi/projeto_landingpage_fernanda',
  },
  {
    title: 'eFood',
    description:
      'Delivery de massas artesanais com cardápio, carrinho com cupons e promoções, e checkout em etapas com validação.',
    stack: ['React', 'TypeScript', 'styled-components', 'React Router'],
    image: efood,
    link: 'https://projeto-efood-sable.vercel.app',
    repo: 'https://github.com/FlaviaaMenegossi/projeto-efood',
  },
  {
    title: 'Patinha',
    description:
      'E-commerce para pets com login, carrinho, frete por CEP, pedidos salvos no banco e pagamento com Mercado Pago em modo de teste.',
    stack: ['React', 'TypeScript', 'Supabase', 'Mercado Pago'],
    image: patinha,
    link: 'https://patinha-tau.vercel.app',
    repo: 'https://github.com/FlaviaaMenegossi/patinha',
  },
  {
    title: 'Convite de Casamento',
    description:
      'Convite digital com abertura animada em envelope, contagem regressiva e confirmação de presença salva numa planilha.',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'styled-components'],
    image: conviteCasamento,
    link: 'https://convite-flavia-vinicius.vercel.app',
    repo: 'https://github.com/FlaviaaMenegossi/convite_casamento',
  },
];
