'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useRegisterAgent } from '@/hooks/useRegisterAgent';

export function RegistrationForm() {
  const [name, setName] = useState('');
  const [uri, setUri] = useState('ipfs://');
  const { register, isPending, isConfirming, isSuccess } = useRegisterAgent();

  const handleRegister = () => {
    const metadata = JSON.stringify({ name: name || `Agent`, uri });
    const dataUri = `data:application/json,${encodeURIComponent(metadata)}`;
    register(dataUri);
  };

  return (
    <Card className="max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Register Your Agent</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium">Agent Name</label>
          <Input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="My AI Agent"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Metadata URI</label>
          <Input
            value={uri}
            onChange={e => setUri(e.target.value)}
            placeholder="ipfs://..."
          />
        </div>
        <Button
          onClick={handleRegister}
          disabled={isPending || isConfirming}
          className="w-full"
        >
          {isPending ? 'Confirm in Wallet...' : isConfirming ? 'Minting...' : 'Mint Agent NFT'}
        </Button>
        {isSuccess && (
          <p className="text-emerald-500 text-sm text-center">Agent registered successfully!</p>
        )}
      </CardContent>
    </Card>
  );
}
