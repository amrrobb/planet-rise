import { PlanetRiseDashboard } from '@/components/PlanetRiseDashboard';

export default function HomePage() {
  const PLANET_RISE_CONFIG = {
    operatorId: process.env.NEXT_PUBLIC_HEDERA_OPERATOR_ID || '0.0.1469',
    operatorKey: process.env.NEXT_PUBLIC_HEDERA_OPERATOR_KEY || '0x73173d0995f825dfb4c8c0f4bef91dbc7f5f264effd5de6163f9b286b2efc7c6',
    co2eTokenId: process.env.NEXT_PUBLIC_CO2E_TOKEN_ADDRESS || '0.0.21817',
    retireSbtId: process.env.NEXT_PUBLIC_RETIRE_SBT_ADDRESS || '0.0.21818',
  };

  return <PlanetRiseDashboard {...PLANET_RISE_CONFIG} />;
}