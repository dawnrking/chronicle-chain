// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title HistoryNFT (历史碎片NFT)
 * @dev 用户贡献的历史内容可以铸造成独特的NFT收藏品
 */
contract HistoryNFT is ERC721, ERC721URIStorage, ERC721Enumerable, Ownable {
    uint256 private _tokenIdCounter;
    
    // 稀有度等级
    enum Rarity { Common, Uncommon, Rare, Epic, Legendary }
    
    // 历史碎片结构
    struct HistoryFragment {
        uint256 tokenId;
        string title;           // 历史事件标题
        string dynasty;         // 朝代
        string contentHash;     // IPFS内容哈希
        Rarity rarity;          // 稀有度
        address contributor;    // 贡献者
        uint256 createdAt;      // 创建时间
        uint256 verifications;  // 验证次数
        bool isVerified;        // 是否已验证
    }
    
    // tokenId => HistoryFragment
    mapping(uint256 => HistoryFragment) public fragments;
    
    // 朝代 => tokenIds
    mapping(string => uint256[]) public dynastyFragments;
    
    // 用户 => 铸造的NFT数量
    mapping(address => uint256) public userMintCount;
    
    // 授权的铸造者
    mapping(address => bool) public minters;
    
    event FragmentMinted(
        uint256 indexed tokenId,
        address indexed contributor,
        string title,
        string dynasty,
        Rarity rarity
    );
    
    event FragmentVerified(uint256 indexed tokenId, address indexed verifier);
    
    constructor() ERC721("HistoryFragment", "HFRAG") Ownable(msg.sender) {}
    
    modifier onlyMinter() {
        require(minters[msg.sender] || msg.sender == owner(), "Not authorized minter");
        _;
    }
    
    function setMinter(address _minter, bool _status) external onlyOwner {
        minters[_minter] = _status;
    }
    
    /**
     * @dev 铸造历史碎片NFT
     */
    function mintFragment(
        address _to,
        string calldata _title,
        string calldata _dynasty,
        string calldata _contentHash,
        Rarity _rarity,
        string calldata _tokenURI
    ) external onlyMinter returns (uint256) {
        _tokenIdCounter++;
        uint256 tokenId = _tokenIdCounter;
        
        _safeMint(_to, tokenId);
        _setTokenURI(tokenId, _tokenURI);
        
        fragments[tokenId] = HistoryFragment({
            tokenId: tokenId,
            title: _title,
            dynasty: _dynasty,
            contentHash: _contentHash,
            rarity: _rarity,
            contributor: _to,
            createdAt: block.timestamp,
            verifications: 0,
            isVerified: false
        });
        
        dynastyFragments[_dynasty].push(tokenId);
        userMintCount[_to]++;
        
        emit FragmentMinted(tokenId, _to, _title, _dynasty, _rarity);
        return tokenId;
    }
    
    /**
     * @dev 验证历史碎片
     */
    function verifyFragment(uint256 _tokenId) external onlyMinter {
        require(_ownerOf(_tokenId) != address(0), "Token does not exist");
        
        fragments[_tokenId].verifications++;
        
        // 达到3次验证自动标记为已验证
        if (fragments[_tokenId].verifications >= 3) {
            fragments[_tokenId].isVerified = true;
        }
        
        emit FragmentVerified(_tokenId, msg.sender);
    }
    
    /**
     * @dev 获取朝代的所有碎片
     */
    function getDynastyFragments(string calldata _dynasty) external view returns (uint256[] memory) {
        return dynastyFragments[_dynasty];
    }
    
    /**
     * @dev 获取碎片详情
     */
    function getFragment(uint256 _tokenId) external view returns (HistoryFragment memory) {
        require(_ownerOf(_tokenId) != address(0), "Token does not exist");
        return fragments[_tokenId];
    }
    
    /**
     * @dev 获取用户的所有NFT
     */
    function getUserFragments(address _user) external view returns (uint256[] memory) {
        uint256 balance = balanceOf(_user);
        uint256[] memory tokenIds = new uint256[](balance);
        
        for (uint256 i = 0; i < balance; i++) {
            tokenIds[i] = tokenOfOwnerByIndex(_user, i);
        }
        
        return tokenIds;
    }
    
    // 必要的重写函数
    function _update(address to, uint256 tokenId, address auth)
        internal
        override(ERC721, ERC721Enumerable)
        returns (address)
    {
        return super._update(to, tokenId, auth);
    }

    function _increaseBalance(address account, uint128 value)
        internal
        override(ERC721, ERC721Enumerable)
    {
        super._increaseBalance(account, value);
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage, ERC721Enumerable)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
