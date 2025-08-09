import { SiDocker, SiAmazonaws, SiKubernetes, SiTerraform, SiPostgresql, SiPython } from 'react-icons/si';
export const skills = [
  { id: 'docker', name: 'Docker', Icon: SiDocker, level: 'Advanced', desc: 'Containerization, image optimization' },
  { id: 'aws', name: 'AWS', Icon: SiAmazonaws, level: 'Advanced', desc: 'EC2, S3, IAM, EKS, Lambda' },
  { id: 'k8s', name: 'Kubernetes', Icon: SiKubernetes, level: 'Intermediate', desc: 'Deployments, services, ingress' },
  { id: 'tf', name: 'Terraform', Icon: SiTerraform, level: 'Intermediate', desc: 'IaC, modules, state' },
  { id: 'sql', name: 'SQL', Icon: SiPostgresql, level: 'Advanced', desc: 'Queries, optimization' },
  { id: 'python', name: 'Python', Icon: SiPython, level: 'Advanced', desc: 'Automation, scripting' },
];
