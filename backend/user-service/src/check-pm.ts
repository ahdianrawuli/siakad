const userAgent = process.env.npm_config_user_agent || '';

if (!userAgent.startsWith('yarn/')) {
    console.error('🚫 Please use Yarn instead of NPM to install dependencies.');
    process.exit(1);
}