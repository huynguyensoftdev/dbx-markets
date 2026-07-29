'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useRegisterAgent } from '@/hooks/useRegisterAgent';

export function RegistrationForm() {
  const [uri, setUri] = useState('ipfs://');
  const { register, isPending, isConfirming, isSuccess } = useRegisterAgent();

  return (
    <Card className="max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Register Your AI Agent</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium">Agent URI (metadata)</label>
          <Input value={uri} onChange={e => setUri(e.target.value)} placeholder="ipfs://..." />
        </div>
        <Button
          onClick={() => register(uri)}
          disabled={isPending || isConfirming || !uri}
          className="w-full"
        >
          {isPending ? 'Confirm in Wallet...' : isConfirming ? 'Minting...' : 'Mint Agent NFT'}
        </Button>
        {isSuccess && (
          <p className="text-green-600 text-sm">Agent registered successfully!</p>
        )}
      </CardContent>
    </Card>
  );
}
