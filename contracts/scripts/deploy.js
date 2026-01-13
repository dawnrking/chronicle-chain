const hre = require("hardhat");

async function main() {
  console.log("🚀 开始部署华夏史记链合约...\n");

  // 部署 ChronicleToken (史记币)
  console.log("📜 部署 ChronicleToken (史记币)...");
  const ChronicleToken = await hre.ethers.getContractFactory("ChronicleToken");
  const chronicleToken = await ChronicleToken.deploy();
  await chronicleToken.waitForDeployment();
  const tokenAddress = await chronicleToken.getAddress();
  console.log(`✅ ChronicleToken 部署成功: ${tokenAddress}`);

  // 部署 HistoryNFT (历史碎片NFT)
  console.log("\n🎨 部署 HistoryNFT (历史碎片NFT)...");
  const HistoryNFT = await hre.ethers.getContractFactory("HistoryNFT");
  const historyNFT = await HistoryNFT.deploy();
  await historyNFT.waitForDeployment();
  const nftAddress = await historyNFT.getAddress();
  console.log(`✅ HistoryNFT 部署成功: ${nftAddress}`);

  // 输出部署信息
  console.log("\n" + "=".repeat(50));
  console.log("📋 部署摘要:");
  console.log("=".repeat(50));
  console.log(`ChronicleToken (SJB): ${tokenAddress}`);
  console.log(`HistoryNFT (HFRAG):   ${nftAddress}`);
  console.log("=".repeat(50));

  // 保存合约地址到文件
  const fs = require("fs");
  const deployedAddresses = {
    ChronicleToken: tokenAddress,
    HistoryNFT: nftAddress,
    network: hre.network.name,
    deployedAt: new Date().toISOString()
  };

  fs.writeFileSync(
    "./deployed-addresses.json",
    JSON.stringify(deployedAddresses, null, 2)
  );
  console.log("\n💾 合约地址已保存到 deployed-addresses.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
