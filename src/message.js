/**
 * メッセージオブジェクトを作成する。
 * @param {number} from ユーザーID
 * @param {string} action アクション文字列(request, response, success, delete)
 * @param {string} itemId アイテムID
 * @param {number} price 単価
 * @param {number} feeling 感情ID
 * @param {number} messageId 関連メッセージID
 * @returns メッセージオブジェクト
 */
function createCommunicateMessage(
  from,
  action,
  itemId,
  price,
  feeling,
  messageId
) {
  return {
    id: Date.now(),
    from,
    action,
    itemId,
    price,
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
function putupMessage(from, itemId, price, feeling) {
  return createCommunicateMessage(
    from,
    "sell",
    itemId,
    price,
    feeling,
    undefined
  );
}

/**
 * 購入メッセージの作成
 * @param {number} from
 * @param {string} itemId
 * @param {number} price
 * @param {number} feeling
 * @param {object} putupMsg
 * @returns メッセージオブジェクト
 */
function buyMessage(from, itemId, price, feeling, putupMsg) {
  return createCommunicateMessage(
    from,
    "buy",
    itemId,
    price,
    feeling,
    putupMsg.id
  );
}
