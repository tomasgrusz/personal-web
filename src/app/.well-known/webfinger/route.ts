// WebFinger alias: lets fediverse users find @grusz@indieweb.social by searching for anything@grusz.dev.
// Mirrors https://indieweb.social/.well-known/webfinger?resource=acct:grusz@indieweb.social

export const dynamic = 'force-static';

const webfinger = {
  subject: 'acct:grusz@indieweb.social',
  aliases: [
    'https://indieweb.social/@grusz',
    'https://indieweb.social/ap/users/117843805100469469',
  ],
  links: [
    {
      rel: 'http://webfinger.net/rel/profile-page',
      type: 'text/html',
      href: 'https://indieweb.social/@grusz',
    },
    {
      rel: 'self',
      type: 'application/activity+json',
      href: 'https://indieweb.social/ap/users/117843805100469469',
    },
    {
      rel: 'http://ostatus.org/schema/1.0/subscribe',
      template: 'https://indieweb.social/authorize_interaction?uri={uri}',
    },
  ],
};

export function GET() {
  return new Response(JSON.stringify(webfinger), {
    headers: {
      'Content-Type': 'application/jrd+json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
