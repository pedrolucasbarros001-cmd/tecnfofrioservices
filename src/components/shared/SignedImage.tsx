import { ImgHTMLAttributes, useState } from 'react';
import { useStorageImage } from '@/utils/storageUrl';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

interface SignedImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string | null | undefined;
  /** Bucket a usar quando o valor guardado é apenas um caminho */
  bucket?: string;
}

/**
 * Imagem que resolve automaticamente ficheiros privados do Storage
 * para um link temporário assinado. Valores em base64 passam inalterados.
 */
export function SignedImage({ src, bucket = 'service-photos', className, alt = '', onError, ...props }: SignedImageProps) {
  const { url: resolved, status, retry } = useStorageImage(src, bucket);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  if (status === 'error' || (resolved && failedUrl === resolved)) {
    return <div className={cn('bg-muted flex items-center justify-center', className)}>
      <Button variant="ghost" size="icon" title="Voltar a carregar fotografia" aria-label={`Voltar a carregar ${alt || 'fotografia'}`}
        onClick={() => { setFailedUrl(null); retry(); }}>
        <RefreshCw className="h-4 w-4" />
      </Button>
    </div>;
  }

  if (!resolved) {
    return <div className={cn('bg-muted animate-pulse', className)} aria-hidden="true" />;
  }

  return <img src={resolved} alt={alt} className={className} {...props} onError={event => { setFailedUrl(resolved); onError?.(event); }} />;
}

export default SignedImage;
