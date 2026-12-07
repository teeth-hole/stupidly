import Image from "next/image";
import { Button } from "@/component/ui/button";
import type { SocialProvider } from "../utility/api";

const providerButtons = {
  kakao: { alt: "카카오 로그인", width: 300, height: 45 },
  naver: { alt: "네이버 로그인", width: 1472, height: 192 },
};

type SocialLoginButtonProps = {
  provider: SocialProvider;
  disabled: boolean;
  onClick: () => void;
};

export function SocialLoginButton({ provider, disabled, onClick }: SocialLoginButtonProps) {
  const { alt, width, height } = providerButtons[provider];

  return (
    <Button
      type="button"
      variant="ghost"
      className="h-12 w-full max-w-[300px] p-0 hover:bg-transparent hover:opacity-90 dark:hover:bg-transparent"
      disabled={disabled}
      onClick={onClick}
    >
      <Image
        src={`/auth/${provider}-login.png`}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full"
        unoptimized
      />
    </Button>
  );
}
