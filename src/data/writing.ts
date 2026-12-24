export interface Article {
  title: string;
  description: string;
  date: string;
  href: string;
}

// Newest first. To add an article, add one entry at the top of this list.
export const articles: Article[] = [
  {
    title: "Modernizing the financial calculations: Inside the Numerinus Ecosystem",
    description: "An inside look at the Numerinus ecosystem for financial calculations in .NET.",
    date: "May 10, 2026",
    href: "https://medium.com/@linustech/modernizing-the-financial-calculations-inside-the-numerinus-ecosystem-f9d4a408da91",
  },
  {
    title: "Prododo: Your Product Management with Dodo Payments Made Easy",
    description: "A console tool for managing products on Dodo Payments programmatically.",
    date: "Apr 13, 2026",
    href: "https://medium.com/@linustech/prododo-your-product-management-with-dodo-payments-made-easy-cbe454f7095d",
  },
  {
    title: "Why did I create TaskProcessor library?",
    description: "Controlled parallelism, retries and failure handling for high-volume .NET workloads.",
    date: "Mar 25, 2026",
    href: "https://medium.com/@linustech/why-did-i-create-taskprocessor-nuget-e49ab07b43d6",
  },
  {
    title: "Why Developers Should Understand Business: A Strategic Advantage in Tech",
    description: "Why business context improves engineering decisions.",
    date: "Aug 10, 2025",
    href: "https://medium.com/@linustech/why-developers-should-understand-business-a-strategic-advantage-in-tech-8ff40de74df4",
  },
  {
    title: "How we used multi-threading in .Net",
    description: "Practical notes on applying multi-threading in a .NET system.",
    date: "Jul 23, 2025",
    href: "https://medium.com/@linustech/how-we-used-multi-threading-in-net-cd2ddf5e45ad",
  },
  {
    title: "Quantum Computing: A way ahead",
    description: "A software engineer's perspective on quantum computing.",
    date: "Jul 17, 2025",
    href: "https://medium.com/@linustech/quantum-computing-a-way-ahead-b2f7b1c566f7",
  },
];
