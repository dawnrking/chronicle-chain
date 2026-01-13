// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ChronicleToken (史记币 - SJB)
 * @dev 用户贡献历史内容获得的奖励代币
 */
contract ChronicleToken is ERC20, Ownable {
    // 贡献类型及其奖励
    uint256 public constant REWARD_SUBMIT = 10 * 10**18;      // 提交历史内容
    uint256 public constant REWARD_VERIFY = 5 * 10**18;       // 验证他人内容
    uint256 public constant REWARD_COMPLETE = 20 * 10**18;    // 完善重要历史事件
    uint256 public constant REWARD_DISCOVER = 50 * 10**18;    // 发现新历史线索
    
    // 授权的奖励发放者（后端服务）
    mapping(address => bool) public rewarders;
    
    // 用户贡献统计
    mapping(address => uint256) public contributionCount;
    mapping(address => uint256) public totalRewardsEarned;
    
    event RewardIssued(address indexed user, uint256 amount, string contributionType);
    event RewarderUpdated(address indexed rewarder, bool status);
    
    constructor() ERC20("ChronicleToken", "SJB") Ownable(msg.sender) {
        // 初始发行1亿代币给合约所有者
        _mint(msg.sender, 100_000_000 * 10**18);
    }
    
    modifier onlyRewarder() {
        require(rewarders[msg.sender] || msg.sender == owner(), "Not authorized rewarder");
        _;
    }
    
    /**
     * @dev 设置奖励发放者权限
     */
    function setRewarder(address _rewarder, bool _status) external onlyOwner {
        rewarders[_rewarder] = _status;
        emit RewarderUpdated(_rewarder, _status);
    }
    
    /**
     * @dev 发放贡献奖励
     */
    function rewardContribution(
        address _user, 
        uint256 _amount, 
        string calldata _contributionType
    ) external onlyRewarder {
        require(_user != address(0), "Invalid user address");
        require(_amount > 0, "Amount must be positive");
        
        _mint(_user, _amount);
        contributionCount[_user]++;
        totalRewardsEarned[_user] += _amount;
        
        emit RewardIssued(_user, _amount, _contributionType);
    }
    
    /**
     * @dev 批量发放奖励
     */
    function batchReward(
        address[] calldata _users,
        uint256[] calldata _amounts,
        string calldata _contributionType
    ) external onlyRewarder {
        require(_users.length == _amounts.length, "Arrays length mismatch");
        
        for (uint256 i = 0; i < _users.length; i++) {
            if (_users[i] != address(0) && _amounts[i] > 0) {
                _mint(_users[i], _amounts[i]);
                contributionCount[_users[i]]++;
                totalRewardsEarned[_users[i]] += _amounts[i];
                emit RewardIssued(_users[i], _amounts[i], _contributionType);
            }
        }
    }
    
    /**
     * @dev 获取用户统计信息
     */
    function getUserStats(address _user) external view returns (
        uint256 balance,
        uint256 contributions,
        uint256 totalEarned
    ) {
        return (
            balanceOf(_user),
            contributionCount[_user],
            totalRewardsEarned[_user]
        );
    }
}
