<?php
$file = 'count.txt';

// ファイルが存在しない場合は0で作成
if (!file_exists($file)) {
    file_put_contents($file, '0');
}

// 排他ロックをかけて読み込み
$fp = fopen($file, 'r+');
flock($fp, LOCK_EX);

$count = (int)fgets($fp);

// POSTリクエスト（ボタン押下）ならカウントを増やす
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $count++;
    rewind($fp);
    ftruncate($fp, 0);
    fwrite($fp, (string)$count);
}

flock($fp, LOCK_UN);
fclose($fp);

echo $count;
?>
