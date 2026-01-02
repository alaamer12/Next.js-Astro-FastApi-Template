import { NextRequest, NextResponse } from 'next/server';

import { createAuthCallbackService } from '@kit/shared/supabase/auth';
import { getSupabaseServerClient } from '@kit/shared/supabase/server-client';

import pathsConfig from '~/config/paths.config';

export async function GET(request: NextRequest) {
  const service = createAuthCallbackService(getSupabaseServerClient());

  const url = await service.verifyTokenHash(request, {
    redirectPath: pathsConfig.app.home,
  });

  return NextResponse.redirect(url);
}
