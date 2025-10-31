import MobileGameUI from '@/components/MobileGameUI';

// PlanetRise Configuration from existing codebase
const PLANET_RISE_CONFIG = {
  operatorId: process.env.NEXT_PUBLIC_HEDERA_OPERATOR_ID || '0.0.1469',
  operatorKey: process.env.NEXT_PUBLIC_HEDERA_OPERATOR_KEY || '0x73173d0995f825dfb4c8c0f4bef91dbc7f5f264effd5de6163f9b286b2efc7c6',
  co2eTokenId: process.env.NEXT_PUBLIC_CO2E_TOKEN_ADDRESS || '0.0.21817',
  retireSbtId: process.env.NEXT_PUBLIC_RETIRE_SBT_ADDRESS || '0.0.21818',
};

export default function GamePage() {
  return (
    <div className="min-h-screen bg-black">
      <MobileGameUI
        operatorId={PLANET_RISE_CONFIG.operatorId}
        operatorKey={PLANET_RISE_CONFIG.operatorKey}
        co2eTokenId={PLANET_RISE_CONFIG.co2eTokenId}
        retireSbtId={PLANET_RISE_CONFIG.retireSbtId}
      />
    </div>
  );
}