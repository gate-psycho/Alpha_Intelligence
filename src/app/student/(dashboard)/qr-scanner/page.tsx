
"use client";

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Camera, QrCode, CheckCircle, XCircle, AlertTriangle, ArrowLeft, CameraOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import jsQR from 'jsqr';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';

type ScanStatus = 'idle' | 'scanning' | 'success' | 'failure';

export default function QrScannerPage() {
  const [status, setStatus] = useState<ScanStatus>('idle');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();

  const stopScanning = () => {
    if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = undefined;
    }
    if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
    }
  }

  const scanQRCode = () => {
    try {
      if (
        videoRef.current &&
        videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA &&
        videoRef.current.videoWidth > 0 &&
        videoRef.current.videoHeight > 0 &&
        canvasRef.current
      ) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        if (context) {
          canvas.height = video.videoHeight;
          canvas.width = video.videoWidth;
          context.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'dontInvert',
          });

          if (code && code.data) {
            stopScanning();
            setStatus('success');
            toast({
              title: "Success!",
              description: `Attendance marked for: ${code.data}`,
            });
            setTimeout(() => setStatus('idle'), 3000);
            return;
          }
        }
      }
    } catch (error) {
      console.error('Error scanning QR code:', error);
      stopScanning();
      setStatus('failure');
      return;
    }
    if (status === 'scanning') {
        animationFrameId.current = requestAnimationFrame(scanQRCode);
    }
  };
  
  const startScan = async () => {
     if (status === 'scanning') return;

    setStatus('scanning');
    try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error('Camera mediaDevices API is not available in this browser or context.');
        }
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(e => {
              console.error("Video play failed:", e);
              setStatus('failure');
            });
            animationFrameId.current = requestAnimationFrame(scanQRCode);
        }
    } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        setStatus('idle');
        toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings.',
        });
    }
  }

  useEffect(() => {
    // Cleanup on component unmount
    return () => {
        stopScanning();
    }
  }, []);
  
  useEffect(() => {
    if (status === 'scanning') {
        animationFrameId.current = requestAnimationFrame(scanQRCode);
    } else {
        stopScanning();
    }
  }, [status]);


  const renderStatusIcon = () => {
    switch (status) {
      case 'success':
        return (
          <div className="flex flex-col items-center gap-4 text-green-500">
            <CheckCircle className="w-16 h-16" />
            <p className="font-semibold">Attendance Marked!</p>
          </div>
        );
      case 'failure':
        return (
          <div className="flex flex-col items-center gap-4 text-red-500">
            <XCircle className="w-16 h-16" />
            <p className="font-semibold">Scan Failed. Try again.</p>
          </div>
        );
      case 'idle':
      default:
        return (
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <QrCode className="w-16 h-16" />
            <p className="font-semibold">Ready to scan attendance</p>
          </div>
        );
    }
  };
  
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40 p-4 sm:p-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Mark Attendance</CardTitle>
          <CardDescription>Scan the QR code displayed by your teacher.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
            <div className="w-full aspect-square bg-secondary rounded-lg flex items-center justify-center border-2 border-dashed relative overflow-hidden">
                {status !== 'scanning' && (
                    <div className="absolute inset-0 flex items-center justify-center z-10 bg-secondary">
                        {renderStatusIcon()}
                    </div>
                )}
                <video ref={videoRef} className={`w-full h-full object-cover ${status === 'scanning' ? 'block' : 'hidden'}`} autoPlay muted playsInline />
                <canvas ref={canvasRef} className="hidden"/>

                 {hasCameraPermission === false && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white z-20">
                        <CameraOff className="h-12 w-12 mb-4" />
                        <p>Camera access is required.</p>
                    </div>
                )}
            </div>

            {hasCameraPermission === false && status === 'idle' && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access in your browser settings to use this feature.
                    </AlertDescription>
                </Alert>
            )}

            <Button onClick={startScan} disabled={status === 'scanning' || hasCameraPermission === false} size="lg" className="w-full">
                <QrCode className="mr-2 h-4 w-4" />
                {status === 'scanning' ? 'Scanning...' : 'Start Scan'}
            </Button>
            <Button variant="outline" asChild className="w-full">
                <Link href="/student/dashboard">
                    <ArrowLeft className="mr-2" />
                    Back to Dashboard
                </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
};
