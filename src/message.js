/**
 * メッセージオブジェクトを作成する。
 * @param {number} from ユーザーID
 * @param {string} action アクション文字列(request, response, success, delete)
 * @param {string} itemId アイテムID
 * @param {number} price 単価
 * @param {number} num 個数
 * @param {number} feeling 感情ID
 * @param {number} messageId 関連メッセージID
 * @returns メッセージオブジェクト
 */
function createCommunicateMessage(
  from,
  action,
  itemId,
  price,
  num,
  feeling,
  messageId
) {
  return {
    id: Date.now() + "-" + from,
    from,
    action,
    itemId,
    price,
    num,
    feeling,
    messageId,
    timestamp: new Date(),
  };
}

/**
 * 出品メッセージの作成
 * @param {number} from
 * @param {string} itemId
 * @param {number} price
 * @param {number} feeling
 * @returns メッセージオブジェクト
 */
function putupMessage(from, itemId, price, num, feeling) {
  const msg = createCommunicateMessage(
    from,
    "sell",
    itemId,
    price,
    num,
    feeling,
    undefined
  );
  // console.log("putupMessage", JSON.stringify(msg));
  return msg;
}

/**
 * 購入メッセージの作成
 * @param {number} from
 * @param {string} itemId
 * @param {number} price
 * @param {number} num
 * @param {number} feeling
 * @param {object} putupMsg
 * @returns メッセージオブジェクト
 */
function buyMessage(from, itemId, feeling, putupMsg) {
  const created = createCommunicateMessage(
    from,
    "buy",
    itemId,
    putupMsg.price,
    putupMsg.num,
    feeling,
    putupMsg.id
  );
  // console.log("buy message", JSON.stringify(created));
  // console.log("buy message -> target sell message", JSON.stringify(putupMsg));
  window.game.linkMessageId(putupMsg.id, created.id);
  return created;
}
