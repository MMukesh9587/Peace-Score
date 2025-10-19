'use client';

import {
  Twitter,
  Facebook,
  Linkedin,
  Copy,
  Share2,
} from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

// WhatsApp icon as an inline SVG component
const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
);


export function SocialShareButtons({ title }: { title: string }) {
  const [currentUrl, setCurrentUrl] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // This ensures the code runs only on the client side
    setCurrentUrl(window.location.href);
  }, []);

  if (!currentUrl) {
    return null; // Or a loading skeleton
  }

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      toast({ title: 'Link Copied!', description: 'You can now share it anywhere.' });
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      toast({ title: 'Error', description: 'Could not copy the link.', variant: 'destructive' });
    });
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: title,
          url: currentUrl,
        });
      } catch (error) {
        // Silently fail if user cancels share
      }
    } else {
        // Fallback for browsers that don't support native share
        handleCopyLink();
    }
  };

  return (
    <div className="my-8 text-center">
      <h3 className="mb-4 text-lg font-semibold text-foreground">Share this post</h3>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="outline" size="icon" asChild>
          <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter">
            <Twitter className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
            <Facebook className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
            <Linkedin className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp">
            <WhatsAppIcon />
          </a>
        </Button>
        <Button variant="outline" size="icon" onClick={handleCopyLink} aria-label="Copy link">
          <Copy className="h-5 w-5" />
        </Button>
         {typeof navigator !== 'undefined' && navigator.share && (
            <Button variant="outline" size="icon" onClick={handleNativeShare} aria-label="More share options">
                <Share2 className="h-5 w-5" />
            </Button>
         )}
      </div>
    </div>
  );
}
