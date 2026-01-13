export default function NFTCard({ nft }) {
  const rarityStyles = {
    Common: 'border-gray-400 bg-gray-400/10',
    Uncommon: 'border-green-400 bg-green-400/10',
    Rare: 'border-blue-400 bg-blue-400/10',
    Epic: 'border-purple-400 bg-purple-400/10',
    Legendary: 'border-yellow-400 bg-yellow-400/10 shimmer'
  };

  const rarityTextStyles = {
    Common: 'text-gray-400',
    Uncommon: 'text-green-400',
    Rare: 'text-blue-400',
    Epic: 'text-purple-400',
    Legendary: 'text-yellow-400'
  };

  return (
    <div className={`card-ancient border-2 ${rarityStyles[nft.rarity] || rarityStyles.Common}`}>
      {/* NFT图片区域 */}
      <div className="aspect-square rounded-lg bg-dynasty-ink mb-4 flex items-center justify-center overflow-hidden">
        <div className="text-6xl opacity-50">📜</div>
      </div>

      {/* NFT信息 */}
      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <h4 className="font-semibold text-dynasty-paper">{nft.title}</h4>
          <span className={`text-xs font-bold ${rarityTextStyles[nft.rarity]}`}>
            {nft.rarity}
          </span>
        </div>

        <p className="text-sm text-dynasty-paper/60">{nft.dynasty}</p>

        <div className="flex items-center gap-2 text-xs text-dynasty-paper/50">
          <span>#{nft.tokenId}</span>
          {nft.isVerified && (
            <span className="text-dynasty-jade">✓ 已验证</span>
          )}
        </div>

        {/* 验证进度 */}
        {!nft.isVerified && (
          <div className="mt-2">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-dynasty-paper/50">验证进度</span>
              <span className="text-dynasty-gold">{nft.verifications}/3</span>
            </div>
            <div className="h-1 bg-dynasty-ink rounded-full overflow-hidden">
              <div 
                className="h-full bg-dynasty-gold transition-all"
                style={{ width: `${(nft.verifications / 3) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
